"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, Store, Stethoscope, Briefcase, Scissors, MonitorSmartphone, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const NICHES = [
  { id: "restaurant", name: "Restaurant", icon: Store, description: "Cafes, Fine Dining, Fast Food" },
  { id: "dental", name: "Dental Clinic", icon: Stethoscope, description: "Orthodontics, Pediatric, General" },
  { id: "realestate", name: "Real Estate", icon: Briefcase, description: "Agencies, Brokers, Properties" },
  { id: "salon", name: "Hair Salon", icon: Scissors, description: "Barbers, Spas, Beauty" },
];

const TEMPLATES = [
  { id: "modern", name: "Modern Minimal", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80" },
  { id: "elegant", name: "Elegant Luxury", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80" },
  { id: "bold", name: "Bold & Vibrant", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80" },
];

export default function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [formData, setFormData] = useState({
    niche: "",
    businessName: "",
    subdomain: "",
    template: "",
    plan: "starter",
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleComplete = async () => {
    setIsProvisioning(true);
    try {
      const token = localStorage.getItem("waas_token");
      const response = await fetch("http://localhost:3001/api/websites", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Provisioning failed");
      }
      
      router.push("/dashboard");
    } catch (error) {
      alert("Error: " + error);
    } finally {
      setIsProvisioning(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-3xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-zinc-400 mb-2">
            <span>Business Type</span>
            <span>Details</span>
            <span>Template</span>
            <span>Checkout</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: "25%" }}
              animate={{ width: `${(step / 4) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Wizard Steps */}
        <div className="bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-white tracking-tight">What's your niche?</h2>
                  <p className="text-zinc-400 mt-1">Select your industry to see tailored website templates.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {NICHES.map((niche) => {
                    const isSelected = formData.niche === niche.id;
                    return (
                      <Card 
                        key={niche.id} 
                        className={`cursor-pointer transition-all duration-200 bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/50 ${isSelected ? 'ring-2 ring-indigo-500 bg-indigo-500/10 border-transparent' : ''}`}
                        onClick={() => setFormData({ ...formData, niche: niche.id })}
                      >
                        <CardContent className="p-6 flex items-start gap-4">
                          <div className={`p-3 rounded-lg ${isSelected ? 'bg-indigo-500 text-white' : 'bg-white/10 text-zinc-300'}`}>
                            <niche.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{niche.name}</h3>
                            <p className="text-sm text-zinc-400">{niche.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-white tracking-tight">Tell us about your business</h2>
                  <p className="text-zinc-400 mt-1">This info will be automatically added to your new website.</p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Business Name</Label>
                    <Input 
                      placeholder="e.g. Joe's Dental Clinic" 
                      className="bg-white/5 border-white/10 text-white"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Preferred Subdomain</Label>
                    <div className="flex">
                      <Input 
                        placeholder="joesdental" 
                        className="bg-white/5 border-white/10 text-white rounded-r-none border-r-0"
                        value={formData.subdomain}
                        onChange={(e) => setFormData({ ...formData, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') })}
                      />
                      <div className="bg-white/10 border border-white/10 border-l-0 rounded-r-md px-4 flex items-center text-zinc-400 text-sm">
                        .mysites.com
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-white tracking-tight">Choose a Template</h2>
                  <p className="text-zinc-400 mt-1">Select a starting design. You can customize everything later.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TEMPLATES.map((template) => {
                    const isSelected = formData.template === template.id;
                    return (
                      <div 
                        key={template.id}
                        className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-200 ${isSelected ? 'border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)]' : 'border-transparent hover:border-white/20'}`}
                        onClick={() => setFormData({ ...formData, template: template.id })}
                      >
                        <div className="h-32 w-full bg-zinc-800 relative">
                          <img src={template.image} alt={template.name} className="w-full h-full object-cover opacity-80" />
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-indigo-500 text-white p-1 rounded-full">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="p-3 bg-zinc-900 border-t border-white/5 text-center">
                          <p className="font-medium text-white text-sm">{template.name}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center mb-6">
                  <MonitorSmartphone className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-semibold text-white tracking-tight">You're all set!</h2>
                <p className="text-zinc-400 max-w-md mx-auto">
                  Your website <strong>{formData.subdomain || 'yourbusiness'}.mysites.com</strong> is ready to be built using the <strong>{TEMPLATES.find(t=>t.id===formData.template)?.name || 'Modern'}</strong> template.
                </p>
                
                <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-xl inline-block text-left w-full max-w-sm">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white font-medium">Pro Plan</span>
                    <span className="text-2xl font-bold text-white">$59<span className="text-sm font-normal text-zinc-400">/mo</span></span>
                  </div>
                  <ul className="space-y-2 text-sm text-zinc-400 mb-6">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400"/> Fully Managed WordPress</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400"/> Custom Domain Support</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400"/> Daily Automated Backups</li>
                  </ul>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" 
                    onClick={handleComplete}
                    disabled={isProvisioning}
                  >
                    {isProvisioning ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Provisioning Website...</>
                    ) : (
                      <><ShieldCheck className="w-4 h-4 mr-2" /> Pay & Provision</>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-6">
            {step > 1 && step < 4 ? (
              <Button variant="ghost" onClick={prevStep} className="text-zinc-400 hover:text-white hover:bg-white/5">
                Back
              </Button>
            ) : <div />}
            
            {step < 4 && (
              <Button 
                onClick={nextStep} 
                className="bg-white text-zinc-950 hover:bg-zinc-200"
                disabled={(step === 1 && !formData.niche) || (step === 2 && !formData.businessName) || (step === 3 && !formData.template)}
              >
                Continue <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
