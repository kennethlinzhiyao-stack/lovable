import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send, Loader2, User, Copy, Check, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";

type Message = {
  role: "user" | "assistant";
  content: string;
  id: string;
  parsedContent?: {
    items: Array<{
      number: number;
      chinese: string;
      cantonese: string;
    }>;
  };
};

const Golden3Seconds = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedItemId, setCopiedItemId] = useState<string | null>(null);

  // 表单字段
  const [productLine, setProductLine] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [supplementaryPrompt, setSupplementaryPrompt] = useState<string>("");
  const [narratorPersona, setNarratorPersona] = useState<string>("");

  // 解析Dify返回的内容
  const parseContent = (content: string) => {
    const items: Array<{ number: number; chinese: string; cantonese: string }> = [];
    
    // 匹配多种格式：
    // 1. 数字. 中文: xxx 粤语: xxx (同一行)
    // 2. 数字. 中文: xxx\n   粤语: xxx (换行)
    // 3. 数字. 中文: xxx\n粤语: xxx (换行无缩进)
    const patterns = [
      /(\d+)\.\s*中文:\s*([^\n]+?)\s*粤语:\s*([^\n]+)/g, // 同一行
      /(\d+)\.\s*中文:\s*([^\n]+?)\s+粤语:\s*([^\n]+)/g, // 同一行，中间有空格
      /(\d+)\.\s*中文:\s*([^\n]+?)\n\s*粤语:\s*([^\n]+)/g, // 换行格式
    ];
    
    for (const regex of patterns) {
      let match;
      while ((match = regex.exec(content)) !== null) {
        const number = parseInt(match[1]);
        const chinese = match[2].trim();
        const cantonese = match[3].trim();
        
        // 避免重复添加
        if (!items.find(item => item.number === number)) {
          items.push({ number, chinese, cantonese });
        }
      }
    }
    
    // 按数字排序
    items.sort((a, b) => a.number - b.number);
    
    return items.length > 0 ? { items } : null;
  };

  const handleSend = async () => {
    // 验证必填字段
    if (!productLine || !topic || !narratorPersona) {
      toast.error("请填写所有必填字段");
      return;
    }

    if (isGenerating) return;

    // 构建用户消息
    const userMessageContent = `产线：${productLine}\n选题：${topic}\n${supplementaryPrompt ? `补充提示词：${supplementaryPrompt}\n` : ""}叙述人称：${narratorPersona}`;
    
    const userMessage: Message = {
      role: "user",
      content: userMessageContent,
      id: Math.random().toString(36).substring(7),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsGenerating(true);

    try {
      // 构建请求体 - 根据Dify API格式
      const requestBody = {
        inputs: {
          产线: productLine,
          选题: topic,
          补充提示词: supplementaryPrompt || "",
          叙述人称: narratorPersona,
        },
        query: `请为"${topic}"生成黄金3秒开头文案，产线：${productLine}，叙述人称：${narratorPersona}${supplementaryPrompt ? `，${supplementaryPrompt}` : ""}`,
        response_mode: "blocking",
        conversation_id: "",
        user: "user-123",
      };

      // 从环境变量或配置中获取API Key，如果没有则使用占位符
      const apiKey = import.meta.env.VITE_DIFY_API_KEY || "app-xxx";
      const apiEndpoint = import.meta.env.VITE_DIFY_API_ENDPOINT || "https://api.dify.ai/v1/chat-messages";

      // 调用Dify API
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API错误响应:", errorText);
        throw new Error(`API请求失败: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      // Dify API通常返回answer字段
      const aiContent = data.answer || data.message || data.text || JSON.stringify(data);

      // 解析内容
      const parsedContent = parseContent(aiContent);

      const aiResponse: Message = {
        role: "assistant",
        content: aiContent,
        id: Math.random().toString(36).substring(7),
        parsedContent: parsedContent || undefined,
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("API调用错误:", error);
      toast.error("生成失败，请检查API配置或稍后重试");
      
      // 如果API调用失败，使用模拟数据
      const mockContent = `【知识库裂变版】

1. 中文: 八成人不清楚的北上高铁冷知识,30秒助你省下一笔路费。
   粤语: 八成人都唔知嘅北上高鐵冷知識,30秒幫你慳返筆車費。

2. 中文: 北上高铁不常说的实用热知识,30秒有机会省到三位数。
   粤语: 北上高鐵唔多講嘅實用熱知識,30秒有機會慳到三位數。

3. 中文: 九成人不清楚的跨境高铁冷门点,30秒教你省下一笔开销。
   粤语: 九成人都唔知嘅跨境高鐵冷門位,30秒教你慳返筆開支。

4. 中文: 九成港人未必知道的跨境高铁冷知识,错过可惜。
   粤语: 九成港人未必知嘅跨境高鐵冷知識,唔睇可惜。

5. 中文: 跨境高铁那些不好意思问的3个问题,乘务员少会主动提。
   粤语: 跨境高鐵嗰啲唔好意思問嘅3個問題,乘務員少會主動提。`;

      const parsedContent = parseContent(mockContent);
      const aiResponse: Message = {
        role: "assistant",
        content: mockContent,
        id: Math.random().toString(36).substring(7),
        parsedContent: parsedContent || undefined,
      };
      setMessages((prev) => [...prev, aiResponse]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyAll = async (content: string, messageId: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(messageId);
    toast.success("已复制全部内容到剪贴板");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyItem = async (item: { chinese: string; cantonese: string }, itemId: string) => {
    const text = `中文: ${item.chinese}\n粤语: ${item.cantonese}`;
    await navigator.clipboard.writeText(text);
    setCopiedItemId(itemId);
    toast.success("已复制到剪贴板");
    setTimeout(() => setCopiedItemId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 flex items-center justify-center p-8">
      <div className="w-full max-w-5xl h-[calc(100vh-4rem)] flex flex-col">
        {/* Header */}
        <Card className="glass-strong p-6 mb-4 border-b-0 rounded-b-none">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
              ⚡
            </div>
            <div>
              <h1 className="text-2xl font-bold">黄金3秒开头</h1>
              <p className="text-sm text-muted-foreground">生成专业的视频开头文案</p>
            </div>
          </div>
        </Card>

        {/* Messages Area */}
        <Card className="glass-strong flex-1 overflow-y-auto p-6 space-y-4 rounded-t-none border-t-0 custom-scrollbar">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-4xl shadow-2xl">
                ⚡
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">黄金3秒开头生成工具</h3>
                <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                  请填写下方表单，我将为您生成专业的视频开头文案，支持中文和粤语两种语言。
                </p>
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
                      <AvatarFallback className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
                        ⚡
                      </AvatarFallback>
                    </Avatar>
                  )}

                  <div className="flex flex-col gap-2 max-w-[80%]">
                    {message.role === "user" ? (
                      <div className="bg-primary/10 text-foreground p-4 rounded-2xl rounded-tr-sm border border-primary/20 whitespace-pre-wrap">
                        {message.content}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {message.parsedContent ? (
                          // 解析后的结构化内容
                          <Card className="bg-card/80 border-border/50 p-6 space-y-4">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-lg font-bold">【知识库裂变版】</h3>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 gap-2"
                                onClick={() => handleCopyAll(message.content, message.id)}
                              >
                                {copiedId === message.id ? (
                                  <>
                                    <Check className="w-4 h-4 text-green-500" />
                                    <span className="text-sm">已复制</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-4 h-4" />
                                    <span className="text-sm">复制全部</span>
                                  </>
                                )}
                              </Button>
                            </div>
                            
                            {message.parsedContent.items.map((item, index) => {
                              const itemId = `${message.id}-${index}`;
                              return (
                                <Card
                                  key={index}
                                  className="bg-muted/30 border-border/30 p-4 space-y-2 hover:bg-muted/50 transition-colors"
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 space-y-2">
                                      <div className="flex items-start gap-2">
                                        <span className="font-semibold text-primary min-w-[3rem]">
                                          {item.number}.
                                        </span>
                                        <div className="flex-1 space-y-1">
                                          <div>
                                            <span className="text-sm font-medium text-muted-foreground">中文: </span>
                                            <span className="text-sm">{item.chinese}</span>
                                          </div>
                                          <div>
                                            <span className="text-sm font-medium text-muted-foreground">粤语: </span>
                                            <span className="text-sm">{item.cantonese}</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 flex-shrink-0"
                                      onClick={() => handleCopyItem(item, itemId)}
                                    >
                                      {copiedItemId === itemId ? (
                                        <Check className="w-4 h-4 text-green-500" />
                                      ) : (
                                        <Copy className="w-4 h-4" />
                                      )}
                                    </Button>
                                  </div>
                                </Card>
                              );
                            })}
                          </Card>
                        ) : (
                          // 原始文本内容
                          <div className="bg-card text-card-foreground p-5 shadow-sm rounded-2xl rounded-tl-sm border border-border/50 whitespace-pre-wrap">
                            {message.content}
                          </div>
                        )}
                      </div>
                    )}

                    {message.role === "assistant" && !message.parsedContent && (
                      <div className="flex items-center gap-1 pl-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                          onClick={() => handleCopyAll(message.content, message.id)}
                        >
                          {copiedId === message.id ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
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
                    <AvatarFallback className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
                      ⚡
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

        {/* Input Form */}
        <Card className="glass-strong p-6 mt-4">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* 产线 */}
              <div className="space-y-2">
                <Label htmlFor="productLine" className="text-sm font-semibold">
                  产线 <span className="text-destructive">*</span>
                </Label>
                <Select value={productLine} onValueChange={setProductLine}>
                  <SelectTrigger className="glass border-border/60">
                    <SelectValue placeholder="请选择产线" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="英铁">英铁</SelectItem>
                    <SelectItem value="西铁">西铁</SelectItem>
                    <SelectItem value="中铁">中铁</SelectItem>
                    <SelectItem value="港铁">港铁</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* 叙述人称 */}
              <div className="space-y-2">
                <Label htmlFor="narratorPersona" className="text-sm font-semibold">
                  叙述人称 <span className="text-destructive">*</span>
                </Label>
                <Select value={narratorPersona} onValueChange={setNarratorPersona}>
                  <SelectTrigger className="glass border-border/60">
                    <SelectValue placeholder="请选择叙述人称" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="无">无</SelectItem>
                    <SelectItem value="第一人称">第一人称</SelectItem>
                    <SelectItem value="第二人称">第二人称</SelectItem>
                    <SelectItem value="第三人称">第三人称</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* 选题 */}
            <div className="space-y-2">
              <Label htmlFor="topic" className="text-sm font-semibold">
                选题 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="请输入选题"
                className="glass border-border/60"
              />
            </div>

            {/* 补充提示词 */}
            <div className="space-y-2">
              <Label htmlFor="supplementaryPrompt" className="text-sm font-semibold">
                补充提示词（语言风格、场景等）<span className="text-muted-foreground text-xs">（选填）</span>
              </Label>
              <Textarea
                id="supplementaryPrompt"
                value={supplementaryPrompt}
                onChange={(e) => setSupplementaryPrompt(e.target.value)}
                placeholder="请输入补充提示词，如语言风格、场景等"
                className="glass border-border/60 min-h-[80px] resize-none"
              />
            </div>

            {/* 提交按钮 */}
            <Button
              onClick={handleSend}
              disabled={!productLine || !topic || !narratorPersona || isGenerating}
              className="w-full h-12 bg-gradient-primary text-white shadow-glow hover:shadow-glow-sm"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  生成中...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  开始生成
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Golden3Seconds;

