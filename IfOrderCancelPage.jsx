import React from "react";
import maincat_image_mmloqs from '../../assets/images/maincat_image_mmloqs.webp'

const IfOrderCancelPage = () => {
  const orders = [
  {
    id: "#1001210",
    product: "C-Lever Kompakt Wireless for modullås t/evolo/exivo",
    price: "1240 Dkk",
    date: "12 March 2026",
    status: "Order Cancelled",
    image: maincat_image_mmloqs,
  },
  {
    id: "#1001211",
    product: "C-Lever TouchGo for modullås t/evolo",
    price: "7,319 Dkk",
    date: "11 March 2026",
    status: "Order Successfully Placed",
    image: maincat_image_mmloqs,
  },
];
  return (
   <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-semibold mb-8">Orders</h1>

        <div className="space-y-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white border rounded-lg shadow-sm pb-6"
            >

              <div className="bg-gray-100 rounded-t-lg grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 p-6">
                <div>
                  <p className="font-medium">Order placed</p>
                  <p>{order.date}</p>
                </div>

                <div>
                  <p className="font-medium">Total</p>
                  <p>{order.price}</p>
                </div>

                <div className="md:text-right">
                  <p className="font-medium">Order Id: {order.id}</p>
                  <a className="text-blue-600 underline text-sm cursor-pointer">
                    Invoice
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-6 p-6">

                <img
                  src={order.image}
                  alt="product"
                  className="w-25 h-25 object-contain"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-semibold mb-2">
                    {order.product}
                  </h2>

                  <p
                    className='font-medium'
                  >
                    Status: <span className={`font-medium text-lg ${
                      order.status.includes("Cancelled")
                        ? "text-red-500"
                        : "text-green-600"
                    }`}>{order.status}</span>
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 md:w-40">

                  {order.status === "Order Successfully Placed" && (
                    <>
                      <button className="bg-yellow-400 hover:bg-yellow-500 rounded-full py-2 font-medium cursor-pointer">
                        Track order
                      </button>

                      <button className="bg-yellow-400 hover:bg-yellow-500 rounded-full py-2 font-medium cursor-pointer">
                        Buy again
                      </button>
 
                      <button className="border rounded-full py-2 font-medium hover:bg-red-400 cursor-pointer">
                        Cancel Order
                      </button>
                    </>
                  )}

                  {order.status === "Order Cancelled" && (
                    <button className="bg-yellow-400 hover:bg-yellow-500 rounded-full py-2 font-medium cursor-pointer">
                      Buy again
                    </button>
                  )}

                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default IfOrderCancelPage;
