const Invoice = () => {
  const lineItems = [
    { desc: "Dk Demo Theme Customization", qty: 2, amount: "$150.00" },
    { desc: "Monthly Subscription", qty: 3, amount: "$25.00" },
    { desc: "Additional Service", qty: 1, amount: "$100.00" },
  ];

  return (
    <div className="max-w-[1100px] mx-auto p-6 md:p-12 text-gray-400">
      <h1 className="text-2xl font-bold text-white mb-10">Invoice</h1>

      <div className="bg-[#1c2434] p-8 md:p-16 rounded-sm border border-gray-800/50 shadow-2xl">

        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-sm">
          <div>
            <p className="mb-2">Client</p>
            <p className="text-white font-bold text-base">Charles Hall</p>
            <p>4183 Forest Avenue</p>
            <p>New York City</p>
            <p>10011</p>
            <p>USA</p>
            <a href="mailto:chris.wood@gmail.com" className="text-blue-500 hover:underline">chris.wood@gmail.com</a>
          </div>

          <div className="md:text-right">
            <p className="mb-2">Payment To</p>
            <p className="text-white font-bold text-base">Dk Demo LLC</p>
            <p>354 Roy Alley</p>
            <p>Denver</p>
            <p>80202</p>
            <p>USA</p>
            <a href="mailto:info@adminkit.com" className="text-blue-500 hover:underline">info@dk-dashboard.com</a>
          </div>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-white font-bold border-b border-gray-700">
                <th className="py-4 font-bold">Description</th>
                <th className="py-4 text-center w-32 font-bold">Quantity</th>
                <th className="py-4 text-right w-32 font-bold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {lineItems.map((item, index) => (
                <tr key={index}>
                  <td className="py-4">{item.desc}</td>
                  <td className="py-4 text-center">{item.qty}</td>
                  <td className="py-4 text-right text-white">{item.amount}</td>
                </tr>
              ))}

              {/* Totals Section */}
              <tr>
                <td colSpan="2" className="py-4 text-right font-bold text-white">Subtotal</td>
                <td className="py-4 text-right text-white">$275.00</td>
              </tr>
              <tr>
                <td colSpan="2" className="py-4 text-right font-bold text-white">Shipping</td>
                <td className="py-4 text-right text-white">$8.00</td>
              </tr>
              <tr>
                <td colSpan="2" className="py-4 text-right font-bold text-white">Discount</td>
                <td className="py-4 text-right text-white">5%</td>
              </tr>
              <tr className="border-t border-gray-700">
                <td colSpan="2" className="py-6 text-right font-bold text-white text-lg">Total</td>
                <td className="py-6 text-right text-white font-bold text-lg">$268.85</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Note */}
        <div className="text-center mb-12">
          <p className="text-xs text-gray-500 italic">
            <span className="font-bold text-gray-400">Extra note:</span> Please send all items at the same time to the shipping address. Thanks in advance.
          </p>
        </div>

        {/* Print Button */}
        <div className="flex justify-center">
          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded transition shadow-lg"
          >
            Print this receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;