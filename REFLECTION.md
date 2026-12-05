# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?
 - Imperative (Plain DOM) is where we can write step by step codes telling the browser how to manually find and mutate the DOM.Meanwhile the declaration (react) is describe what the UI should look like for a given state and React automatically updates the DOM whenever that state will changes.

2. Why must a component name start with a capital letter?
- React uses casing in JSX to distinguish custom components from built-in HTML tags. Lowercase tags basically treated as standard HTML elements, whereas the capitalized names signal to React that it should render a custom component functions.
 
3. What does a fragment <>...</> do, and why not just use a <div>?
- This may allows us to group multiple JSX elements together.Using an unnecessary <div> can clutter the DOM tree and mess up layout styling .
 
4. Name one benefit of splitting the UI into small components.
- It is more reusability and maintainability, when we put it into more specific and small components, it can be reused accross different parts of an application and are significantly easier to read,test, debug and maintain.



# Week 6
1. Explain, step by step, what happens from the moment you click 
Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you 
never call setOrders yourself.

= Clicking Place order on the cart page runs handleSubmit in CheckoutForm.jsx, which checks my name, mahallah and pickup time, then calls the onPlaceOrder prop (handlePlaceOrder in CartPage.jsx). handlePlaceOrder calls placeOrders(user, cart, details) in src/services/orders.js. That function groups the cart lines by vendorId and writes them to Cloud Firestore in one writeBatch, with status: 'Received' and a serverTimestamp(). Once the batch succeeds, handlePlaceOrder empties the cart with clearCart() in CartProvider.jsx and takes me to OrdersPage.jsx with navigate('/orders'). When OrdersPage mounts, it uses the useMyOrders hook, which runs subscribeToMyOrders, an onSnapshot listener filtered with where('studentUid', '==', uid). I don't call setOrders myself after checkout. The listener fires whenever Firestore adds or updates one of my orders, and useMyOrders calls setOrders(data) with the new results.

2. Why is orders a top-level collection, and why does each order 
copy vendorName and each item’s name and price instead of 
storing only IDs?

=I made orders a top-level collection so students and vendors can each get their orders with a single Firestore query, students by filtering on studentUid and vendors on vendorId, without searching through nested vendor subcollections. I also copy vendorName and each item's name and price into the order document (denormalization). That way OrdersPage can show the full receipt in one read, without fetching any vendor or menu documents. It also keeps an accurate record of what the student actually paid, so if a vendor later changes a price or renames their stall, past orders stay the same.

3. Your personal feature: which Firestore path and fields hold its 
data, and which line of your code reads it? Paste that line.

= My personal feature lets students add their own instructions to each item. I store these in the top-level orders collection (orders/{orderId}), inside each order's items array, where every item object has a note string next to itemId, name, price and qty. OrdersPage.jsx reads the saved notes straight from each order's items array with this code:

{order.items.filter((i) => i.note).map((i) => (<li key={i.itemId}>{i.name}: {i.note}</li>))}


## Week7
1. Copy one rule from your firestore.rules (the order or the 
menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

- One line that i choose:
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

- I picked my menu rule. It covers every menu item in a stall's menu subcollection, so the full path is vendors/{vendorId}/menu/{itemId}.
allow read: if true; means anyone can read menu items, including students and guests who aren't signed in. I wanted everyone to be able to browse the menus on CampusEats, so reading has no check at all.
allow write is the strict line. It covers creating, editing and deleting items, and only two kinds of user get through:
Admins. isAdmin() looks at the user's users/{uid} document and checks that role == 'admin'.
The vendor who owns that stall. vendorOwner(vendorId) fetches the parent stall document and returns its ownerUid. The rule then compares that to request.auth.uid, so only the owner's account matches.
The condition that stops everyone else is the || between those two checks. A write only goes through if one side is true. A student isn't an admin and doesn't own the stall, and a rival vendor's uid won't match this stall's ownerUid. Both checks fail for them, so Firestore rejects the write with permission-denied. That means they can't change prices or delete items.

2. For users, vendors, menu and orders: who can read and who 
can write each one, according to your rules?

- users/{uid}: I can read my own profile, and admins can read anyone's. When I'm signed in, I can create my own user document only if role is set to 'student'. I can update my own document as long as role stays the same. Admins can update or delete any user document.

-vendors/{vendorId}: Anyone can read approved stalls (approved == true), and admins and the stall's ownerUid can also read unapproved applications. A signed-in user can create a stall application only with their own ownerUid and with approved == false. Stall owners can update their stall but can't change approved or ownerUid. Admins can create, update and delete any stall.

-vendors/{vendorId}/menu/{itemId}: Anyone can read menu items, even if they aren't signed in. Only admins or the stall's ownerUid can create, update or delete them.

-orders/{orderId}: Only three people can read an order: the student who placed it (studentUid), the vendor who owns the stall (vendorOwnerUid), and an admin. A signed-in student can create an order with status == 'Received' matching the stall's vendorOwnerUid. Vendors can update only the status field on their orders. Students can update only pickupTime, or delete their order, while status == 'Received'

3. Why is hiding the vendor buttons in React not enough to stop a 
student changing a menu price? What actually stops it?

- Hiding the vendor buttons in React, or wrapping routes in RoleRoute, only changes what shows up on the screen in the student's browser. The Firebase config keys in a frontend web app are public, so any student can open the developer console (F12) and call Firestore functions like updateDoc themselves to change a menu price. Client-side checks can always be bypassed, because the student controls the JavaScript running on their own machine. What actually stops the change is my deployed firestore.rules. Google's servers check those rules on every read and write request before anything in the database changes.