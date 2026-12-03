# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): No 
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): No
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 4 
- Tool(s): Gemini
- What I asked for: I asked for ai to explain in details the concepts, the codes , how it works based on the slides given. I also asked what should i do if i made the change of the codes.
- What I kept, changed or rejected, and why: I check first is it allign with my projects.
- One thing the AI got wrong and how I fixed it: Its about react-router installation error, i encounter the error by sending it to the AI and it gives the command to install the react router in terminal before run the project.

## Week 5 
- Tool(s): Gemini
- What I asked for: I asked the ai to help me by explaining the code integration for Firebase Authentication and also connecting with my digit 7 personal features which is order notes feature to signed-in users.
- What I kept, changed or rejected, and why: I kept the AuthProvider,LoginPage,RegisterPage,ProtectedRoute. Ive updated the CartItem because they follow the Lav 5 procedures and keep /cart protected as confirmed by my lecturer.
- One thing the AI got wrong and how I fixed it: The ,env.local in the root directory without quotes or spaces and restarting the Vite server to fix the aut/invalid-api-key error/ I also checked that /cart should remain wrapped in ProtectedRoute rather than open to guest.

## Week 6
- Tool(s): Gemini
- What I asked for: I asked the Ai to help me explain the Firestore parts. How does it works, what can i perform there and so on.
- What I kept, changed, or rejected, and why: I kept the split between services and hooks (services/orders.js and hooks/useMyOrders.js), splitting batch orders by vendorId, and the Digit 7 notes integration, because all three fit the Lab 6 architecture.
- One thing the AI got wrong and how I fixed it: An old copy of src/components/CartPage.jsx from previous lab was still in the project next to src/pages/CartPage.jsx, and it caused TypeError: placeOrder is not a function. I fixed it by deleting the unused component file and updating src/pages/CartPage.jsx to call placeOrders and clearCart. 