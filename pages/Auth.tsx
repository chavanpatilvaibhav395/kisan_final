import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { Button } from '../components/Button';
import { Sprout, Tractor, Store, User as UserIcon } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'role' | 'phone' | 'otp'>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep('phone');
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate backend verification
    setTimeout(() => {
      const mockUser: User = {
        id: Date.now().toString(),
        name: selectedRole === UserRole.FARMER ? "Ram Lal" : (selectedRole === UserRole.RETAILER ? "Agri Supplies Co." : "Priya Singh"),
        phone: phone,
        role: selectedRole || UserRole.FARMER,
        location: "Maharashtra, India"
      };
      onLogin(mockUser);
    }, 1500);
  };

  const RoleCard = ({ role, icon: Icon, label, desc }: any) => (
    <button
      onClick={() => handleRoleSelect(role)}
      className="flex flex-col items-center p-6 bg-white border-2 border-gray-100 rounded-2xl hover:border-agri-500 hover:bg-agri-50 transition-all group shadow-sm hover:shadow-md"
    >
      <div className="w-16 h-16 bg-agri-100 rounded-full flex items-center justify-center text-agri-600 mb-4 group-hover:scale-110 transition-transform">
        <Icon size={32} />
      </div>
      <h3 className="font-bold text-lg text-gray-900">{label}</h3>
      <p className="text-sm text-gray-500 text-center mt-2">{desc}</p>
    </button>
  );

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-agri-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-agri-600 rounded-xl shadow-lg mb-6">
            <Sprout size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-agri-900 mb-4">Welcome to KisanMitr</h1>
          <p className="text-lg text-agri-800">Select your profile to continue</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          <RoleCard 
            role={UserRole.FARMER} 
            icon={Tractor} 
            label="Farmer" 
            desc="Get crop advice, weather, and market prices."
          />
          <RoleCard 
            role={UserRole.RETAILER} 
            icon={Store} 
            label="Retailer" 
            desc="Sell seeds, fertilizers, and tools."
          />
          <RoleCard 
            role={UserRole.CONSUMER} 
            icon={UserIcon} 
            label="Consumer" 
            desc="Buy fresh produce directly from farmers."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
        <button onClick={() => setStep('role')} className="text-sm text-gray-400 hover:text-gray-600 mb-6">
          &larr; Back
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {step === 'phone' ? 'Enter Mobile Number' : 'Verify OTP'}
        </h2>
        <p className="text-gray-500 mb-8">
          {step === 'phone' 
            ? 'We will send you a one-time password.' 
            : `Enter the code sent to +91 ${phone}`}
        </p>

        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-500">+91</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-agri-500 focus:border-transparent outline-none transition-shadow"
                  placeholder="98765 43210"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Send OTP
            </Button>
          </form>
        ) : (
          <form onSubmit={handleOtpVerify} className="space-y-6">
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">One-Time Password</label>
               <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 text-center text-2xl tracking-widest rounded-lg border border-gray-300 focus:ring-2 focus:ring-agri-500 outline-none"
                  placeholder="1234"
                  maxLength={4}
                  required
                />
                <p className="text-xs text-right text-agri-600 mt-2 cursor-pointer">Resend OTP</p>
            </div>
            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Verify & Login
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};