// // import { getUserOrders } from "@/server/orders/get-user-orders"

// import { getUserOrders } from "@/servises/orders/get-user-orders"

// export default async function AllOrders() {

//   const orders = await getUserOrders()

//   return (
//     <div className="container mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-6">My Orders</h1>

//       {orders?.length === 0 ? (
//         <p>No orders found</p>
//       ) : (
//         <div className="space-y-6">
//           {orders?.map((order: any) => (
//             <div
//               key={order._id}
//               className="border p-4 rounded-lg shadow"
//             >
//               <h2 className="font-bold">
//                 Order ID: {order._id}
//               </h2>

//               <p>Total Price: {order.totalOrderPrice} EGP</p>
//               <p>Payment Method: {order.paymentMethodType}</p>
//               <p>Paid: {order.isPaid ? "Yes" : "No"}</p>
//               <p>Delivered: {order.isDelivered ? "Yes" : "No"}</p>

//               <div className="mt-3">
//                 {order.cartItems?.map((item: any) => (
//                   <div key={item._id} className="flex gap-4 my-2">
//                     <img
//                       src={item.product.imageCover}
//                       alt={item.product.title}
//                       className="w-16"
//                     />
//                     <div>
//                       <p>{item.product.title}</p>
//                       <p>Count: {item.count}</p>
//                       <p>Price: {item.price} EGP</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }
import { getUserOrders } from "@/servises/orders/get-user-orders"

export default async function AllOrders() {

  const orders = await getUserOrders()

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        My Orders
      </h1>

      {orders?.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          No orders found
        </div>
      ) : (
        <div className="space-y-8">
          {orders?.map((order: any) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-md border p-6"
            >
              {/* Order Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b pb-4 mb-4">
                <div>
                  <h2 className="font-semibold text-lg">
                    Order ID: <span className="text-gray-500">{order._id}</span>
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Payment Method: {order.paymentMethodType}
                  </p>
                </div>

                <div className="mt-3 md:mt-0 text-right">
                  <p className="text-xl font-bold text-green-600">
                    {order.totalOrderPrice} EGP
                  </p>

                  <div className="flex gap-2 justify-end mt-2">
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending Payment"}
                    </span>

                    <span
                      className={`px-3 py-1 text-sm rounded-full ${
                        order.isDelivered
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.isDelivered ? "Delivered" : "Processing"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="space-y-4">
                {order.cartItems?.map((item: any) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-4 border rounded-lg p-3 hover:shadow-sm transition"
                  >
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-20 h-20 object-cover rounded-md"
                    />

                    <div className="flex-1">
                      <p className="font-medium">
                        {item.product.title}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Quantity: {item.count}
                      </p>
                    </div>

                    <div className="font-semibold text-green-600">
                      {item.price} EGP
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
