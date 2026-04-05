import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Bell, 
  Camera, 
  MessageSquare, 
  Droplets, 
  Footprints, 
  Check, 
  Home, 
  MessageCircle, 
  Utensils, 
  User, 
  Mic,
  Flame
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-emerald-50/80 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-container flex items-center justify-center shadow-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5WScVJh6VAum2T8nPyokoR26Mnu7csyrs35_rkdbtWJhOXqrS0ugsBK-_GhTsatVCNB_nHTxCUo9tTV50xGeApw2Esjo9BqyBJrtO0L-_-IE7rfcBsZe0EJHFDMQNR5uClOBqCSXfkbqmAJbTkLgC_SNqUS_x4DFqdH3M0Bca6s5YNq1q-qb1qna9ZjSZQ71zcxgpSng33MNTeodiV1cLQrsNkECLMoqy1TkC7ANeL1_iS9i4N71rLS_tNHVW5JRuEcgKECMkURM" 
              alt="User" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-2xl font-black text-primary tracking-tighter font-headline">变瘦</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-primary hover:opacity-80 transition-opacity active:scale-95">
          <Bell size={24} />
        </button>
      </header>

      <main className="pt-24 px-6 space-y-8 max-w-2xl mx-auto">
        {/* Hero Section: Calorie Burn */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-500"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Progress Ring */}
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  className="text-surface-container-low" 
                  cx="96" cy="96" r="88" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                />
                <motion.circle 
                  initial={{ strokeDashoffset: 553 }}
                  animate={{ strokeDashoffset: 200 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-primary" 
                  cx="96" cy="96" r="88" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                  strokeDasharray="553"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-bold font-headline tracking-tight text-on-surface">1,250</span>
                <span className="text-[10px] tracking-widest text-outline font-label uppercase">今日摄入 / 2,000 千卡</span>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 bg-secondary-container/30 px-4 py-2 rounded-full">
                <Flame size={18} className="text-secondary fill-secondary" />
                <span className="font-bold text-on-secondary-container font-headline text-sm">连续打卡 7 天</span>
              </div>
              <h2 className="text-2xl font-bold font-headline text-on-surface leading-tight">
                太棒了！<br/>你今天动力十足。
              </h2>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                你已完成今日运动目标的 62%。再散步一小会儿就能达成目标了。
              </p>
            </div>
          </div>
        </motion.section>

        {/* AI Assistant Conversation */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-4"
        >
          <div className="shrink-0 w-12 h-12 rounded-full ring-4 ring-primary-container/30 overflow-hidden bg-white shadow-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCngRKIllafM7v_jYXES0OI_NJh_6lBHPGop_GSwJsZxeSc4tYuwL-hUOAAA-QUN88B5bVwt2aZIKtT455UF7qZvXUuBozBEqGyw0bgs75mVusPDURAvxlHjFLjKFOKyuf6EET7E2L3-fB-S7VbY_S7SDgV746iOkyTfUlj26MxIWZ2sp_xYWyFH3rHmBP_Dg11qx4g812ISxQdE0lIPDGAaSG1o1DNcTnrz4JXhypxqG_Zem7hIfvsv8sPJ-oYl5ze6_vNBsGlNw4" 
              alt="AI Assistant" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="glass-card p-5 rounded-xl rounded-tl-none shadow-sm border border-white/20 max-w-[85%]">
            <p className="text-on-surface leading-relaxed text-[15px] font-medium">
              早上好！准备好<span className="text-primary font-bold">散步 10 分钟</span>了吗？现在的天气非常适合运动。🌿
            </p>
          </div>
        </motion.section>

        {/* Bento Grid Actions */}
        <section className="grid grid-cols-2 gap-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-surface-container-lowest p-6 rounded-xl text-left transition-all hover:bg-primary-container/20 duration-300 shadow-sm"
          >
            <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
              <Camera size={28} />
            </div>
            <h3 className="font-bold font-headline text-lg">拍照记餐</h3>
            <p className="text-outline text-xs mt-1">简单拍，智能记</p>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary/5 rounded-full group-hover:scale-150 transition-transform"></div>
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-surface-container-lowest p-6 rounded-xl text-left transition-all hover:bg-secondary-container/20 duration-300 shadow-sm"
          >
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare size={28} />
            </div>
            <h3 className="font-bold font-headline text-lg">咨询 AI</h3>
            <p className="text-outline text-xs mt-1">减脂百科全知道</p>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-secondary/5 rounded-full group-hover:scale-150 transition-transform"></div>
          </motion.button>
        </section>

        {/* Today's Habits */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-headline text-on-surface">今日习惯</h2>
            <button className="text-primary font-bold text-sm tracking-wide uppercase font-label hover:underline">编辑</button>
          </div>
          <div className="space-y-3">
            <HabitItem 
              icon={<Droplets size={20} />} 
              title="喝水" 
              subtitle="目标: 2.5L • 已喝 1.2L" 
              colorClass="bg-blue-50 text-blue-500"
            />
            <HabitItem 
              icon={<Footprints size={20} />} 
              title="走路 5000 步" 
              subtitle="目标: 5,000 • 已走 3,240" 
              colorClass="bg-emerald-50 text-primary"
              checked
            />
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/90 backdrop-blur-2xl rounded-t-[3rem] shadow-[0_-8px_30px_rgb(0,0,0,0.04)] z-50">
        <NavItem icon={<Home size={24} />} label="首页" active />
        <NavItem icon={<MessageCircle size={24} />} label="AI 咨询" />
        <NavItem icon={<Utensils size={24} />} label="记录" />
        <NavItem icon={<User size={24} />} label="我的" />
      </nav>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center z-40"
      >
        <Mic size={28} />
      </motion.button>
    </div>
  );
}

function HabitItem({ icon, title, subtitle, colorClass, checked = false }: { 
  icon: ReactNode, 
  title: string, 
  subtitle: string, 
  colorClass: string,
  checked?: boolean
}) {
  return (
    <motion.label 
      whileHover={{ x: 4 }}
      className="flex items-center justify-between p-5 bg-white rounded-xl cursor-pointer hover:bg-emerald-50/50 transition-colors group shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{title}</h4>
          <p className="text-xs text-outline">{subtitle}</p>
        </div>
      </div>
      <div className="relative w-7 h-7">
        <input 
          type="checkbox" 
          className="peer absolute opacity-0 w-full h-full cursor-pointer" 
          defaultChecked={checked}
        />
        <div className="w-7 h-7 rounded-full border-2 border-outline peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center transition-all">
          <Check size={14} className="text-white opacity-0 peer-checked:opacity-100" />
        </div>
      </div>
    </motion.label>
  );
}

function NavItem({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <a 
      href="#" 
      className={`flex flex-col items-center justify-center p-3 transition-all duration-300 ${
        active 
          ? "bg-emerald-100 text-primary rounded-full scale-105" 
          : "text-slate-400 hover:text-primary"
      }`}
    >
      {icon}
      <span className="font-headline font-semibold text-[10px] tracking-wide mt-1">{label}</span>
    </a>
  );
}
