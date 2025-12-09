import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Pencil, Upload, BarChart3, User as UserIcon, ChevronDown, Users, MessageSquare } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ContentCreation from "@/components/workspace/ContentCreation";
import SmartEditing from "@/components/workspace/SmartEditing";
import BatchPublish from "@/components/workspace/BatchPublish";
import DataInsights from "@/components/workspace/DataInsights";

const Workspace = () => {
  const [activeTab, setActiveTab] = useState("content");
  const [activeSubmenu, setActiveSubmenu] = useState<string>("hot");
  const [currentTeam, setCurrentTeam] = useState("AI批量组");

  const tabs = [
    { 
      value: "content", 
      label: "内容创作", 
      icon: Sparkles,
      submenus: [
        { id: "hot", label: "低粉爆款", icon: "🔥", avatar: "👨‍🚀", name: "Chris", desc: "低分爆款查找" },
        { id: "trending", label: "实时热点", icon: "📈", avatar: "👩‍💼", name: "Tyler", desc: "实时行业热点" },
        { id: "hook", label: "黄金三秒", icon: "⚡", avatar: "🦸‍♂️", name: "Mason", desc: "开头5秒钩子大师" },
        { id: "selling", label: "卖点包装", icon: "💎", avatar: "👸", name: "Emma", desc: "产品卖点包装专家" },
        { id: "localize", label: "脚本本地化", icon: "🌍", avatar: "👨‍✈️", name: "Lucas", desc: "多语言本地化顾问" },
        { id: "review", label: "脚本审核", icon: "✅", avatar: "👮‍♀️", name: "Guard", desc: "合规风控管家" },
        { id: "remix", label: "复刻包变", icon: "🔄", avatar: "🧙‍♂️", name: "Alex", desc: "爆款复刻达人" }
      ]
    },
    { 
      value: "editing", 
      label: "智能剪辑", 
      icon: Pencil,
      submenus: [
        { id: "templates", label: "剪辑模板", icon: "📋" },
        { id: "materials", label: "素材库", icon: "🎬" },
        { id: "finished", label: "成片库", icon: "✨" },
        { id: "progress", label: "审核进程", icon: "⏳" },
        { id: "ai-material", label: "AI画面素材", icon: "🤖" },
        { id: "web-material", label: "网络素材搬取", icon: "🌐" }
      ]
    },
    { 
      value: "publish", 
      label: "发布管理", 
      icon: Upload,
      submenus: [
        { id: "accounts", label: "账号管理", icon: "👥" },
        { id: "publish", label: "内容发布", icon: "📤" },
        { id: "operation", label: "账号运营", icon: "📊" },
        { id: "takedown", label: "内容下架", icon: "🗑️" }
      ]
    },
    { 
      value: "insights", 
      label: "数据洞察", 
      icon: BarChart3,
      submenus: [
        { id: "overview", label: "数据总览", icon: "📊" },
        { id: "analysis", label: "智能分析", icon: "🧠" },
        { id: "trending", label: "爆款视频", icon: "🚀" },
        { id: "details", label: "视频详情", icon: "📝" }
      ]
    }
  ];

  const teams = [
    "AI批量组",
    "英铁运营组",
    "西铁运营组",
    "港铁运营组"
  ];

  const currentTab = tabs.find(t => t.value === activeTab);

  const renderContent = () => {
    switch(activeTab) {
      case "content":
        return <ContentCreation activeSubmenu={activeSubmenu} />;
      case "editing":
        return <SmartEditing />;
      case "publish":
        return <BatchPublish />;
      case "insights":
        return <DataInsights />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Enhanced Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-border/60 backdrop-blur-2xl bg-background/95 shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          {/* Logo Section - More Prominent */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3 pr-6 border-r border-border/60 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-11 h-11 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Sparkles className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight gradient-text">TripFlow</h1>
                <p className="text-xs text-muted-foreground font-medium tracking-wide">轻松创作，全球传播</p>
              </div>
            </Link>
            
            {/* Main Navigation - More Prominent */}
            <nav className="flex items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.value;
                return (
                  <Button
                    key={tab.value}
                    variant="ghost"
                    size="lg"
                    onClick={() => {
                      const firstSubmenu = tab.submenus?.[0];
                      setActiveTab(tab.value);
                      setActiveSubmenu(firstSubmenu?.id || "");
                    }}
                    className={`
                      relative h-12 px-6 font-semibold text-base transition-all duration-300
                      ${isActive 
                        ? "text-primary bg-gradient-secondary shadow-lg scale-105" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40 hover:scale-102"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5 mr-2.5" strokeWidth={2.5} />
                    {tab.label}
                    {isActive && (
                      <>
                        <div className="absolute inset-0 bg-gradient-primary opacity-5 rounded-lg" />
                        <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-primary rounded-full shadow-glow-sm" />
                      </>
                    )}
                  </Button>
                );
              })}
            </nav>
          </div>

          {/* User Section - Enhanced */}
          <div className="flex items-center gap-4">
            {/* Team Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 h-10 px-4 glass border-border/60 hover:bg-muted/50">
                  <Users className="w-4 h-4 text-primary" strokeWidth={2.5} />
                  <span className="font-medium">{currentTeam}</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 glass-strong">
                <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">切换团队</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {teams.map((team) => (
                  <DropdownMenuItem
                    key={team}
                    onClick={() => setCurrentTeam(team)}
                    className={`cursor-pointer ${currentTeam === team ? "bg-primary/10 text-primary font-medium" : ""}`}
                  >
                    <Users className="w-4 h-4 mr-2" strokeWidth={2.5} />
                    {team}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-3 h-10 px-3 hover:bg-muted/50">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-foreground">张贤杰</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow-sm ring-2 ring-background">
                    <UserIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 glass-strong">
                <DropdownMenuLabel>
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold">张贤杰</span>
                    <span className="text-xs text-muted-foreground font-normal">{currentTeam}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>个人设置</DropdownMenuItem>
                <DropdownMenuItem>账号安全</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">退出登录</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Layout: Enhanced Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Enhanced Left Sidebar */}
        <aside className="w-72 border-r border-border/60 bg-gradient-to-b from-card/60 to-card/40 backdrop-blur-xl flex flex-col shadow-sm">
          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto py-4 px-4 custom-scrollbar">
            <div className="space-y-2">
              {currentTab?.submenus.map((submenu) => {
                const isActive = activeSubmenu === submenu.id;
                const isPersonalized = 'avatar' in submenu; // 判断是否为拟人化菜单项
                
                return (
                  <button
                    key={submenu.id}
                    onClick={() => setActiveSubmenu(submenu.id)}
                    className={`
                      w-full group relative rounded-2xl text-left font-medium 
                      transition-all duration-300 flex items-center gap-3.5 overflow-hidden
                      ${isPersonalized ? 'p-3' : 'p-3.5'}
                      ${isActive
                        ? "bg-gradient-to-br from-primary/10 to-primary/5 shadow-lg scale-[1.02] border-2 border-primary/30" 
                        : "bg-card/60 hover:bg-card/80 border border-border/40 hover:border-primary/20 hover:shadow-md"
                      }
                    `}
                  >
                    {/* Decorative background gradient */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50" />
                    )}
                    
                    {/* Icon/Avatar with background */}
                    <div className={`
                      relative rounded-xl flex items-center justify-center shrink-0
                      transition-all duration-300
                      ${isPersonalized ? 'w-11 h-11 text-2xl' : 'w-9 h-9 text-xl'}
                      ${isActive 
                        ? "bg-primary/15 scale-110 shadow-lg" 
                        : "bg-muted/40 group-hover:bg-muted/60 group-hover:scale-105"
                      }
                    `}>
                      {isPersonalized ? (submenu as any).avatar : submenu.icon}
                    </div>
                    
                    {/* Content */}
                    {isPersonalized ? (
                      // 拟人化布局 - 内容创作
                      <div className="flex-1 relative min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <h4 className={`font-bold text-base ${isActive ? "text-primary" : "text-foreground"}`}>
                            {(submenu as any).name}
                          </h4>
                          {isActive && (
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-glow-sm" />
                          )}
                        </div>
                        <p className={`text-xs font-medium ${isActive ? "text-primary/70" : "text-muted-foreground"}`}>
                          {(submenu as any).desc}
                        </p>
                      </div>
                    ) : (
                      // 简洁布局 - 其他模块
                      <div className="flex-1 flex items-center justify-between min-w-0">
                        <span className={`text-sm font-medium ${isActive ? "text-primary" : "text-foreground"}`}>
                          {submenu.label}
                        </span>
                        {isActive && (
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        )}
                      </div>
                    )}
                    
                    {/* Active indicator bar */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-gradient-primary rounded-r-full shadow-glow-sm" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar Footer - Enhanced */}
          <div className="p-3 space-y-2 border-t border-border/60 bg-card/60">
            {/* Stats Card - Compact */}
            <div className="glass-strong rounded-xl p-3 space-y-2 border border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-glow-sm" />
                  <span className="text-xs font-semibold text-foreground">系统运行正常</span>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-primary" strokeWidth={2.5} />
              </div>
              
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold gradient-text">127</span>
                <span className="text-xs text-muted-foreground">今日已生成内容</span>
              </div>
              
              <div className="h-1.5 bg-muted/40 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-gradient-primary rounded-full transition-all duration-500" />
              </div>
            </div>
            
            {/* Feedback Button */}
            <Button 
              variant="outline" 
              className="w-full h-14 glass border-primary/20 hover:border-primary/40 group relative overflow-hidden transition-all duration-300 hover:bg-primary/5"
            >
              <div className="relative flex items-center justify-center gap-2 w-full">
                {/* 猫爪图标 */}
                <div className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                  🐾
                </div>
                
                {/* 文字内容 - 单行 */}
                <span className="text-sm font-medium text-foreground/80 group-hover:text-primary transition-colors">
                  用得不爽？来吐个槽
                </span>
              </div>
            </Button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-gradient-to-br from-background via-background to-muted/10">
          <div className="p-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Workspace;
