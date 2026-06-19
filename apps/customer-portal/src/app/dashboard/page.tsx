"use client";

import { motion } from "framer-motion";
import { Activity, Globe, CreditCard, Settings, LogOut, ExternalLink, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-zinc-950/50 p-6 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            WaaS Platform
          </div>
          <nav className="space-y-2">
            {[
              { icon: Activity, label: "Overview", active: true },
              { icon: Globe, label: "My Sites" },
              { icon: CreditCard, label: "Billing" },
              { icon: Settings, label: "Settings" },
            ].map((item, idx) => (
              <a
                key={idx}
                href="#"
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active 
                    ? "bg-indigo-500/10 text-indigo-400" 
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <a href="/login" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
          <LogOut className="w-4 h-4" />
          Sign out
        </a>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 space-y-8">
          
          <header className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-semibold text-white tracking-tight">Dashboard Overview</h1>
              <p className="text-zinc-400 mt-1">Manage your active subscriptions and websites.</p>
            </div>
            <Button className="bg-white text-zinc-950 hover:bg-zinc-200">
              Create New Site
            </Button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">Total Active Sites</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">1</div>
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">Monthly Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">0<span className="text-lg text-zinc-500"> GB</span></div>
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">Current Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-indigo-400">Pro</div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white tracking-tight">Your Websites</h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-zinc-950/50 border-indigo-500/30 overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                        joesdental.mysites.com
                        <span className="text-[10px] uppercase tracking-wider font-bold bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full">
                          Provisioning
                        </span>
                      </h3>
                      <p className="text-sm text-zinc-400">WordPress is being installed. This usually takes 2-3 minutes.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 w-full md:w-auto">
                    <Button variant="outline" className="w-full md:w-auto border-white/10 bg-transparent text-zinc-300" disabled>
                      <Settings className="w-4 h-4 mr-2" /> Manage
                    </Button>
                    <Button className="w-full md:w-auto bg-white/5 text-zinc-500 cursor-not-allowed" disabled>
                      Visit Site <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  
                </CardContent>
              </Card>
            </motion.div>
          </div>

        </div>
      </main>
    </div>
  );
}
