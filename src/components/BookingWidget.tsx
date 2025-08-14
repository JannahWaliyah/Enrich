import React, { useState } from 'react';
import { Calendar, Users, ChevronDown, Plane } from 'lucide-react';

const BookingWidget = () => {
  const [tripType, setTripType] = useState('return');
  const [paymentType, setPaymentType] = useState('cash');
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [showPassengers, setShowPassengers] = useState(false);

  const updatePassengers = (type: string, operation: string) => {
    setPassengers(prev => ({
      ...prev,
      [type]: operation === 'add' 
        ? Math.min(prev[type as keyof typeof prev] + 1, 9)
        : Math.max(prev[type as keyof typeof prev] - 1, type === 'adults' ? 1 : 0)
    }));
  };

  const totalPassengers = passengers.adults + passengers.children + passengers.infants;

  return (
    <div className="bg-white rounded-lg shadow-2xl p-6 max-w-4xl mx-auto -mt-16 relative z-10">
      {/* Payment Type Selector */}
      <div className="mb-6">
        <span className="text-sm font-medium text-gray-700 mr-4">Pay by:</span>
        <div className="inline-flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={paymentType === 'cash'}
              onChange={() => setPaymentType('cash')}
              className="mr-2"
            />
            Card / Cash
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="miles"
              checked={paymentType === 'miles'}
              onChange={() => setPaymentType('miles')}
              className="mr-2"
            />
            Miles
          </label>
        </div>
      </div>

      {/* Trip Type Selector */}
      <div className="flex space-x-6 mb-6 border-b">
        <button
          onClick={() => setTripType('return')}
          className={`pb-2 px-1 border-b-2 transition-colors ${
            tripType === 'return' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-blue-600'
          }`}
        >
          Return
        </button>
        <button
          onClick={() => setTripType('oneway')}
          className={`pb-2 px-1 border-b-2 transition-colors ${
            tripType === 'oneway' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-blue-600'
          }`}
        >
          One-way
        </button>
        <button
          onClick={() => setTripType('multicity')}
          className={`pb-2 px-1 border-b-2 transition-colors ${
            tripType === 'multicity' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-blue-600'
          }`}
        >
          Multicity
        </button>
      </div>

      {/* Booking Form */}
      <form className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* From Location */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select departure city</option>
              <option>Kuala Lumpur (KUL)</option>
              <option>Singapore (SIN)</option>
              <option>Bangkok (BKK)</option>
              <option>London (LHR)</option>
            </select>
          </div>

          {/* To Location */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select destination city</option>
              <option>Sydney (SYD)</option>
              <option>Tokyo (NRT)</option>
              <option>Paris (CDG)</option>
              <option>New York (JFK)</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Find flights
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Dates */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {tripType === 'return' ? 'Departure & Return' : 'Departure'}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder={tripType === 'return' ? 'Select dates' : 'Select date'}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                readOnly
              />
              <Calendar className="absolute right-3 top-3 text-gray-400" size={20} />
            </div>
          </div>

          {/* Passengers */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
            <button
              type="button"
              onClick={() => setShowPassengers(!showPassengers)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-left flex items-center justify-between focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <div className="flex items-center space-x-2">
                <Users size={20} className="text-gray-400" />
                <span>{totalPassengers} Passenger{totalPassengers > 1 ? 's' : ''}</span>
              </div>
              <ChevronDown size={20} className="text-gray-400" />
            </button>

            {showPassengers && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4">
                {/* Adults */}
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">Adults</div>
                    <div className="text-sm text-gray-500">Above 12 years old</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => updatePassengers('adults', 'subtract')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{passengers.adults}</span>
                    <button
                      type="button"
                      onClick={() => updatePassengers('adults', 'add')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">Children</div>
                    <div className="text-sm text-gray-500">2 - below 12 years</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => updatePassengers('children', 'subtract')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{passengers.children}</span>
                    <button
                      type="button"
                      onClick={() => updatePassengers('children', 'add')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infants */}
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">Infants</div>
                    <div className="text-sm text-gray-500">Below 2 years</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => updatePassengers('infants', 'subtract')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{passengers.infants}</span>
                    <button
                      type="button"
                      onClick={() => updatePassengers('infants', 'add')}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cabin Class */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cabin Class</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Economy</option>
              <option>Business</option>
              <option>Business Suite</option>
            </select>
          </div>

          {/* Promo Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code</label>
            <input
              type="text"
              placeholder="Optional"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookingWidget;