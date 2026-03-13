import React from "react";
import { IoSaveOutline } from "react-icons/io5";

const OrderCancel = () => {
  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          Are you sure you want to cancel this order?
        </h1>

        <div className="mb-6">
          <p className="font-semibold mb-2">Items Ordered (1) :</p>

          <a href="#" className="text-blue-600 underline block mb-3">
            C-Lever Kompakt Wireless for modullås t/evolo/exivo
          </a>

          <p className="text-red-500 font-semibold text-lg">Price: 7,206 DKK</p>
        </div>

        <div className="mb-10 flex flex-col md:flex-row md:items-center gap-6">
          <label className="font-medium">Reason for cancellation :</label>

          <select className="border rounded-md px-4 py-2 w-full md:w-80 md:flex-none min-w-0 cursor-pointer">
            <option className="">Select reason below</option>
            <option className="">Ordered by mistake</option>
            <option className="">Found cheaper</option>
            <option className="">Delivery time too long</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-end">
          <div className="border rounded-lg p-6 w-full lg:w-[520px] bg-white shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="font-semibold mb-2">Pick up Address:</p>

                <div className="border rounded-md p-3 text-sm text-gray-600">
                  <p>20565,</p>
                  <p>kophehangan,</p>
                  <p>denmark.</p>
                  <p className="mt-2">Phone: 9849326855</p>
                </div>
              </div>

              <div>
                <p className="font-semibold mb-2">Refund Method</p>

                <select className="border rounded-md px-3 py-2 w-full md:flex-none cursor-pointer">
                  <option className="">Online payment</option>
                  <option className="">Bank transfer</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="border px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2 cursor-pointer rounded-4xl">
                <IoSaveOutline /> Save
              </button>
            </div>
          </div>

          <div className="w-full lg:w-auto flex lg:items-end">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-8 py-3 rounded-full shadow-md cursor-pointer">
              Cancel order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCancel;
