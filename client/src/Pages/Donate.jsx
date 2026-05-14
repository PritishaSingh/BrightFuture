import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { submitDonation } from '../api';

export default function Donate() {
  const addToast = useToast();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donated, setDonated] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const amounts = [
    { amount:500, label:'Feed a child for a month', icon:'fa-utensils' },
    { amount:1500, label:'School supplies for 5 children', icon:'fa-book' },
    { amount:5000, label:'Sponsor education for 6 months', icon:'fa-graduation-cap' },
    { amount:12000, label:'Fund a full annual scholarship', icon:'fa-award' },
  ];

  const handleDonate = async () => {
    const amount = selectedAmount || parseInt(customAmount);
    if (!amount || amount < 1) { addToast('Please select or enter an amount', 'error'); return; }
    try {
      await submitDonation({ amount });
      setDonated(true);
      addToast(`Thank you for your generous donation of Rs. ${amount.toLocaleString()}!`);
    } catch (err) {
      addToast('Donation failed. Please try again.', 'error');
    }
  };

  return (
    <div className="page-transition pt-20 md:pt-24">
   <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700">

  {/* Background Glow */}
  <div className="absolute inset-0">
    
    <div className="absolute top-10 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl animate-pulse"></div>

    <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>

  </div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white text-sm font-medium mb-6">
      <i className="fa-solid fa-hand-holding-heart"></i>
      Donate
    </span>

    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white mt-2 mb-6">
      Every Rupee Counts
    </h1>

    <p className="text-ocean-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
      Your contribution helps provide education, meals, books, and a brighter
      future for children in need.
    </p>

  </div>
</section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {donated ? (
            <div className="text-center py-16 animate-fadeUp">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <i className="fas fa-heart text-white text-5xl"></i>
              </div>
              <h2 className="font-display text-4xl font-bold text-ocean-800 mb-4">Thank You!</h2>
              <p className="text-gray-600 text-lg max-w-lg mx-auto mb-8">Your donation will directly impact a child's life. Transaction recorded in database.</p>
              <button onClick={() => { setDonated(false); setSelectedAmount(null); setCustomAmount(''); setShowQR(false); }} className="btn-primary px-8 py-4 rounded-xl font-semibold">Make Another Donation</button>
            </div>
          ) : (
            <div className="animate-fadeIn">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-ocean-800 mb-4">Choose Your Impact</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mb-8">
                {amounts.map((a,i) => (
                  <button key={i} onClick={() => { setSelectedAmount(a.amount); setCustomAmount(''); }}
                    className={`donation-card rounded-2xl p-6 bg-white text-left shadow-sm ${selectedAmount === a.amount ? 'selected' : ''}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedAmount === a.amount ? 'bg-ocean-500 text-white' : 'bg-ocean-50 text-ocean-600'} transition-colors`}>
                        <i className={`fas ${a.icon} text-lg`}></i>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedAmount === a.amount ? 'border-ocean-500 bg-ocean-500' : 'border-gray-300'}`}>
                        {selectedAmount === a.amount && <i className="fas fa-check text-white text-xs"></i>}
                      </div>
                    </div>
                    <p className="font-display text-2xl font-bold text-ocean-800">Rs. {a.amount.toLocaleString()}</p>
                    <p className="text-gray-500 text-sm mt-1">{a.label}</p>
                  </button>
                ))}
              </div>
              <div className="bg-sand rounded-2xl p-6 mb-8 border border-ocean-100/30">
                <label className="block text-sm font-semibold text-ocean-800 mb-2">Or enter a custom amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">Rs.</span>
                  <input type="number" value={customAmount} onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }} placeholder="Enter amount" min="1" className="input-field w-full pl-12 pr-4 py-3 rounded-xl bg-white" />
                </div>
              </div>
              <div className="text-center mb-6">
                <button onClick={handleDonate} className="btn-gold px-10 py-4 rounded-xl font-semibold text-base shadow-xl inline-flex items-center gap-2">
                  <i className="fas fa-heart"></i> Donate {(selectedAmount || customAmount) ? `Rs. ${(selectedAmount || parseInt(customAmount) || 0).toLocaleString()}` : 'Now'}
                </button>
              </div>
              <div className="text-center">
                <button onClick={() => setShowQR(!showQR)} className="text-ocean-600 hover:text-ocean-800 text-sm font-medium transition-colors">
                  <i className="fas fa-qrcode mr-1"></i> {showQR ? 'Hide' : 'Show'} QR Code for UPI
                </button>
              </div>
              {showQR && (
                <div className="mt-6 text-center animate-fadeUp">
                  <div className="inline-block bg-white rounded-2xl p-6 shadow-lg border border-ocean-100/30">
                    <div className="w-48 h-48 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-0.5 p-8">
                        {Array.from({length:64}, (_,i) => <div key={i} className={`rounded-sm ${Math.random() > 0.4 ? 'bg-ocean-800' : 'bg-white'}`}></div>)}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm font-medium">Scan to pay via UPI</p>
                    <p className="text-ocean-600 text-xs mt-1">brightfuture@upi</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}