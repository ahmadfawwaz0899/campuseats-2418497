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

