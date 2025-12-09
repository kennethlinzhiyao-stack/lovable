import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, User, Copy, ThumbsUp, ThumbsDown, Check } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";

type AIAssistant = {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  color: string;
  placeholder: string;
  suggestions: string[];
};

type Message = {
  role: "user" | "assistant";
  content: string;
  id: string;
  feedback?: "like" | "dislike" | null;
};

interface ContentCreationProps {
  activeSubmenu?: string;
}

const ContentCreation = ({ activeSubmenu }: ContentCreationProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const assistants: AIAssistant[] = [
    {
      id: "hot",
      name: "Chris",
      role: "低粉爆款查找",
      description: "低粉爆款",
      avatar: "👨‍🚀",
      color: "from-orange-500 to-red-500",
      placeholder: "描述你的产品或目标受众，我帮你找到低粉爆款案例...",
      suggestions: ["帮我找旅游类低粉爆款视频", "搜索美妆护肤类爆款案例", "查找3C数码类小号爆款"]
    },
    {
      id: "trending",
      name: "Tyler",
      role: "实时行业热点",
      description: "实时热点",
      avatar: "👩‍💼",
      color: "from-purple-500 to-pink-500",
      placeholder: "告诉我你关注的行业或话题，我为你追踪实时热点...",
      suggestions: ["今日旅游行业热点话题", "本周社交媒体热门趋势", "最新出行相关热搜事件"]
    },
    {
      id: "hook",
      name: "Mason",
      role: "开头5秒钩子大师",
      description: "黄金三秒",
      avatar: "🦸‍♂️",
      color: "from-yellow-500 to-orange-500",
      placeholder: "描述你的视频主题和目标受众，我为你设计吸睛开头...",
      suggestions: ["旅游攻略视频的开头钩子", "产品测评的悬念开场", "生活vlog的情感共鸣开头"]
    },
    {
      id: "selling",
      name: "Emma",
      role: "产品卖点包装专家",
      description: "卖点包装",
      avatar: "👸",
      color: "from-pink-500 to-purple-500",
      placeholder: "介绍你的产品特点，我帮你提炼核心卖点和包装话术...",
      suggestions: ["酒店产品卖点提炼", "旅游线路亮点包装", "机票产品差异化话术"]
    },
    {
      id: "localize",
      name: "Lucas",
      role: "多语言本地化顾问",
      description: "脚本本地化",
      avatar: "👨‍✈️",
      color: "from-blue-500 to-cyan-500",
      placeholder: "提供原始脚本和目标市场，我帮你做本地化适配...",
      suggestions: ["中文脚本转英文市场", "适配东南亚地区文化", "欧洲市场本地化建议"]
    },
    {
      id: "review",
      name: "Guard",
      role: "合规风控管家",
      description: "脚本审核",
      avatar: "👮‍♀️",
      color: "from-green-500 to-teal-500",
      placeholder: "粘贴你的脚本内容，我帮你检查合规风险...",
      suggestions: ["审核广告法合规性", "检查平台敏感词", "评估版权侵权风险"]
    },
    {
      id: "remix",
      name: "Alex",
      role: "爆款复刻达人",
      description: "爆款脚本1变多",
      avatar: "🧙‍♂️",
      color: "from-indigo-500 to-purple-500",
      placeholder: "分享一个爆款脚本，我帮你衍生出多个变体版本...",
      suggestions: ["复刻爆款结构生成新脚本", "同一卖点多角度演绎", "爆款公式套用不同产品"]
    }
  ];

  const currentAssistant = assistants.find(a => a.id === activeSubmenu) || assistants[0];

  const generateId = () => Math.random().toString(36).substring(7);

  const handleSend = async () => {
    if (!inputValue.trim() || isGenerating) return;

    const userMessage: Message = { role: "user", content: inputValue, id: generateId() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsGenerating(true);

    // 模拟AI生成 - 根据不同助手返回不同格式的内容
    setTimeout(() => {
      let responseContent = "";
      
      if (currentAssistant.id === "hook") {
        responseContent = `根据您的需求"${userMessage.content}"，我为您设计了以下开头钩子：

🎯 **方案一：悬念反问式**
"你知道吗？90%的人去巴厘岛都踩了这个坑..."

💡 **方案二：痛点共鸣式**
"还在为选酒店头疼？3分钟教你避开所有雷区！"

🌟 **方案三：数据冲击式**
"省了3000块！这个订房技巧99%的人不知道"

✨ **方案四：场景代入式**
"想象一下，躺在马尔代夫的水屋里看日落..."`;
      } else if (currentAssistant.id === "selling") {
        responseContent = `基于您的产品"${userMessage.content}"，我提炼了以下核心卖点：

📦 **核心卖点提炼**

| 维度 | 卖点 | 话术建议 |
|------|------|----------|
| 价格 | 性价比超高 | "同等品质，价格直降40%" |
| 体验 | 独家特权 | "专属VIP通道，0排队入园" |
| 服务 | 贴心保障 | "7×24小时管家服务，有问必答" |

🎯 **推荐主打话术**
"别人花5000住的酒店，我们只要2999，还送接机+早餐！"`;
      } else {
        responseContent = `根据您的需求"${userMessage.content}"，我为您生成了以下方案：

🎯 **方案一**
突出情感共鸣，引发用户共情

💡 **方案二**
制造紧迫感，促进即时决策

🌟 **方案三**
故事化叙述，增强代入感`;
      }

      const aiResponse: Message = {
        role: "assistant",
        content: responseContent,
        id: generateId(),
        feedback: null
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleCopy = async (content: string, messageId: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(messageId);
    toast.success("已复制到剪贴板");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (messageId: string, type: "like" | "dislike") => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedback: msg.feedback === type ? null : type }
        : msg
    ));
    toast.success(type === "like" ? "感谢您的反馈！" : "我们会继续改进");
  };

  // 如果没有选择AI助手，显示提示
  if (!activeSubmenu) {
    return (
      <div className="h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">👈</div>
          <h3 className="text-xl font-bold text-foreground">请从左侧选择一个AI助手</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            选择一个专业的AI助手来帮助你创作优质内容
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      {/* Chat Header */}
      <Card className="glass-strong p-4 mb-4 border-b-0 rounded-b-none">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentAssistant?.color} flex items-center justify-center text-2xl shadow-lg`}>
            {currentAssistant?.avatar}
          </div>
          <div>
            <h3 className="font-bold text-lg">{currentAssistant?.name}</h3>
            <p className="text-xs text-muted-foreground">{currentAssistant?.role}</p>
          </div>
        </div>
      </Card>

      {/* Messages Area */}
      <Card className="glass-strong flex-1 overflow-y-auto p-6 space-y-4 rounded-t-none border-t-0">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentAssistant?.color} flex items-center justify-center text-4xl shadow-2xl`}>
              {currentAssistant?.avatar}
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">
                我是{currentAssistant?.role} {currentAssistant?.name}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                {currentAssistant?.placeholder}
              </p>
            </div>
            
            {/* Quick Suggestions - 根据助手个性化 */}
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {currentAssistant?.suggestions.map((suggestion, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  className="glass border-primary/20 hover:bg-primary/10 hover:border-primary/40"
                  onClick={() => setInputValue(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <Avatar className="w-9 h-9 mt-1 flex-shrink-0">
                    <AvatarFallback className="bg-muted/80 text-xl">
                      {currentAssistant?.avatar}
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div className="flex flex-col gap-2 max-w-[70%]">
                  <div
                    className={`
                      rounded-2xl whitespace-pre-wrap leading-relaxed
                      ${message.role === "user"
                        ? "bg-primary/10 text-foreground p-4 rounded-tr-sm border border-primary/20"
                        : "bg-card text-card-foreground p-5 shadow-sm rounded-tl-sm border border-border/50"
                      }
                    `}
                  >
                    {message.content}
                  </div>
                  
                  {/* AI回复的操作按钮 */}
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-1 pl-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                        onClick={() => handleCopy(message.content, message.id)}
                      >
                        {copiedId === message.id ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-8 w-8 p-0 ${message.feedback === "like" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                        onClick={() => handleFeedback(message.id, "like")}
                      >
                        <ThumbsUp className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-8 w-8 p-0 ${message.feedback === "dislike" ? "text-destructive" : "text-muted-foreground hover:text-foreground"}`}
                        onClick={() => handleFeedback(message.id, "dislike")}
                      >
                        <ThumbsDown className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
                
                {message.role === "user" && (
                  <Avatar className="w-9 h-9 mt-1 flex-shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            
            {isGenerating && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-9 h-9 mt-1 flex-shrink-0">
                  <AvatarFallback className="bg-muted/80 text-xl">
                    {currentAssistant?.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="bg-card text-card-foreground p-5 rounded-2xl rounded-tl-sm shadow-sm border border-border/50">
                  <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      {/* Input Area - 使用Textarea支持多行 */}
      <Card className="glass-strong p-4 mt-4">
        <div className="flex gap-3 items-end">
          <Textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={currentAssistant?.placeholder}
            className="flex-1 min-h-[48px] max-h-[120px] resize-none glass border-border/60 focus:border-primary/50"
            disabled={isGenerating}
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim() || isGenerating}
            className="h-12 px-6 bg-gradient-primary text-white shadow-glow hover:shadow-glow-sm"
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                发送
              </>
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">按 Enter 发送，Shift + Enter 换行</p>
      </Card>
    </div>
  );
};

export default ContentCreation;
