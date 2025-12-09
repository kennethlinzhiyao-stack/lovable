import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Video, Shield, Share2, BarChart3, TrendingUp, Wand2 } from "lucide-react";

const Landing = () => {
  const features = [
    {
      icon: "✍️",
      title: "AI智能创作",
      description: "基于GPT-4的脚本生成引擎，支持批量创作、爆款仿写、自动润色等，100倍优质量产"
    },
    {
      icon: "🎬",
      title: "批量混剪制作",
      description: "模板化流程生产，智能素材拼接合，并发混剪技术，一次生成600条视频爆款"
    },
    {
      icon: "💡",
      title: "合规防火墙",
      description: "三层审核机制：关键词过滤 + AI敏感检测 + 人工复核，从原文社合规风险"
    },
    {
      icon: "🚀",
      title: "多平台发布",
      description: "一键发布到TikTok、Instagram等平台，支持定时发布、批量编辑标签，节省80%操作时间"
    },
    {
      icon: "📊",
      title: "数据洞察",
      description: "实时数据看板，AI能力分析后观、识别爆款规律、提供可执行优化建议"
    },
    {
      icon: "🔥",
      title: "爆款追踪",
      description: "自动监控行业爆款内容，AI即解析、一键复刻到剪辑板库，流动可复用的内容模板库"
    }
  ];

  const workflowSteps = [
    [
      { title: "素材库", icon: Video },
      { title: "热点追踪", icon: TrendingUp },
      { title: "爆款分析", icon: BarChart3 }
    ],
    [
      { title: "AI脚本生成", icon: Wand2 },
      { title: "合规审核", icon: Shield },
      { title: "脚本库", icon: Sparkles }
    ],
    [
      { title: "批量混剪", icon: Video },
      { title: "模板管理", icon: Sparkles },
      { title: "数字人配音", icon: Wand2 }
    ],
    [
      { title: "多平台发布", icon: Share2 },
      { title: "数据追踪", icon: BarChart3 },
      { title: "智能洞察", icon: TrendingUp }
    ]
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Sparkles className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">TripFlow</h1>
              <p className="text-[10px] text-gray-500">Create Smarter, Reach Further</p>
            </div>
          </div>
          <Link to="/workspace">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white border-0 shadow-lg shadow-purple-500/30">
              进入平台
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 text-purple-500/20 text-sm font-mono animate-pulse">
            Tyler Zhang [运营经理] TR025235<br />
            2025-11-24日 15:30
          </div>
          <div className="absolute top-40 right-20 text-blue-500/20 text-sm font-mono animate-pulse" style={{animationDelay: '0.5s'}}>
            Chris Wang [内容策划] CR089471<br />
            2025-11-24日 15:29
          </div>
          <div className="absolute bottom-40 left-1/4 text-purple-500/20 text-sm font-mono animate-pulse" style={{animationDelay: '1s'}}>
            Tyler Zhang [运营经理] TR025235<br />
            2025-11-24日 15:30
          </div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 backdrop-blur-xl mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">AI驱动的内容生产平台</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              TripFlow
            </span>
            <span className="text-white"> 内容生产中台</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            从选题到发布的全链路智能化生产平台<br />
            提升内容团队运营效率，让创作更高效
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4">
            <Link to="/workspace">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white border-0 shadow-lg shadow-purple-500/30 h-12 px-8 text-base">
                进入工作台
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-gray-700 bg-gray-900/50 hover:bg-gray-800/50 text-white h-12 px-8 text-base">
              了解功能
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="container mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
              FEATURES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">核心功能</h2>
            <p className="text-xl text-gray-400">覆盖内容生产全链路的智能化工具</p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform border border-purple-500/20">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/5 group-hover:to-blue-600/5 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">技术架构</h2>
            <p className="text-xl text-gray-400">基于AI的全链路自动化生产系统</p>
          </div>

          {/* Workflow Diagram */}
          <div className="space-y-8">
            {workflowSteps.map((row, rowIndex) => (
              <div key={rowIndex} className="relative">
                <div className="grid grid-cols-3 gap-4">
                  {row.map((step, stepIndex) => {
                    const Icon = step.icon;
                    return (
                      <div key={stepIndex} className="relative">
                        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/40 transition-all group">
                          <Icon className="w-6 h-6 mx-auto mb-2 text-purple-400 group-hover:scale-110 transition-transform" />
                          <h4 className="font-semibold text-white">{step.title}</h4>
                        </div>

                        {/* Arrow Right */}
                        {stepIndex < 2 && (
                          <ArrowRight className="absolute top-1/2 -right-2 -translate-y-1/2 translate-x-full w-4 h-4 text-purple-500/50 hidden lg:block" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Arrow Down */}
                {rowIndex < workflowSteps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <ArrowRight className="w-5 h-5 text-purple-500/50 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            准备好提升内容生产效率了吗？
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            立即加入TripFlow，体验AI驱动的智能化内容生产流程
          </p>
          <Link to="/workspace">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white border-0 shadow-xl shadow-purple-500/30 h-14 px-10 text-lg">
              立即开始
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="container mx-auto px-6 text-center text-sm text-gray-500">
          <p>© 2024 TripFlow by Trip.com. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
