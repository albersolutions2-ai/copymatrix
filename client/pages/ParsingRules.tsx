import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Activity,
  AlertCircle,
  CheckCircle,
  Plus,
  X,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Edit2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ParsingStep = "keywords" | "symbols" | "tp-selection" | "ignore-rules";

interface Keyword {
  id: string;
  text: string;
  type: "buy" | "sell" | "long" | "short" | "sl" | "tp" | "custom";
}

interface Symbol {
  id: string;
  text: string;
  brokerVersion: string;
  enabled: boolean;
}

interface TPCloserRule {
  tp: string;
  closePercentage: number;
}

interface PartialCloserRules {
  [key: string]: TPCloserRule[];
}

export default function ParsingRules() {
  const [step, setStep] = useState<ParsingStep>("keywords");
  const [keywords, setKeywords] = useState<Keyword[]>([
    { id: "1", text: "BUY", type: "buy" },
    { id: "2", text: "SELL", type: "sell" },
    { id: "3", text: "LONG", type: "long" },
    { id: "4", text: "SHORT", type: "short" },
    { id: "5", text: "SL", type: "sl" },
    { id: "6", text: "TP", type: "tp" },
  ]);
  const [symbols, setSymbols] = useState<Symbol[]>([
    { id: "1", text: "XAUUSD", brokerVersion: "XAUUSD", enabled: true },
    { id: "2", text: "EURUSD", brokerVersion: "EURUSD", enabled: true },
    { id: "3", text: "GBPUSD", brokerVersion: "GBPUSD", enabled: false },
    { id: "4", text: "BTCUSD", brokerVersion: "BTCUSD", enabled: true },
  ]);
  const [tpOptions, setTpOptions] = useState<string[]>([
    "TP1",
    "TP2",
    "TP3",
    "All",
  ]);
  const [ignoreRules, setIgnoreRules] = useState<string[]>([
    "Forwarded from",
    "No SL",
  ]);
  const [partialCloserRules, setPartialCloserRules] =
    useState<PartialCloserRules>({
      TP1: [{ tp: "TP1", closePercentage: 50 }],
      TP2: [{ tp: "TP2", closePercentage: 30 }],
      TP3: [{ tp: "TP3", closePercentage: 20 }],
      All: [
        { tp: "TP1", closePercentage: 50 },
        { tp: "TP2", closePercentage: 30 },
        { tp: "TP3", closePercentage: 20 },
      ],
    });
  const [newKeyword, setNewKeyword] = useState("");
  const [newSymbol, setNewSymbol] = useState("");
  const [newBrokerVersion, setNewBrokerVersion] = useState("");
  const [newTPOption, setNewTPOption] = useState("");
  const [newIgnoreRule, setNewIgnoreRule] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Modal states
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiDescription, setAiDescription] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showBrokerModal, setShowBrokerModal] = useState(false);
  const [pendingSymbolForBroker, setPendingSymbolForBroker] = useState("");
  const [showPartialCloserModal, setShowPartialCloserModal] = useState(false);
  const [selectedTPForCloser, setSelectedTPForCloser] = useState<string>("");

  const steps: { id: ParsingStep; label: string; description: string }[] = [
    {
      id: "keywords",
      label: "Keywords",
      description: "Define trade action keywords",
    },
    {
      id: "symbols",
      label: "Symbols",
      description: "Select trading instruments",
    },
    {
      id: "tp-selection",
      label: "TP Selection",
      description: "Choose which TPs to copy",
    },
    {
      id: "ignore-rules",
      label: "Ignore Rules",
      description: "Set exclusion criteria",
    },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  // Keywords handlers
  const addKeyword = () => {
    if (!newKeyword.trim()) {
      setError("Keyword cannot be empty");
      return;
    }
    setKeywords([
      ...keywords,
      { id: `kw_${Date.now()}`, text: newKeyword, type: "custom" },
    ]);
    setNewKeyword("");
    setSuccess("Keyword added");
  };

  const removeKeyword = (id: string) => {
    setKeywords(keywords.filter((k) => k.id !== id));
  };

  // Symbols handlers
  const addSymbol = () => {
    if (!newSymbol.trim()) {
      setError("Symbol cannot be empty");
      return;
    }
    // Show broker version modal before adding
    setPendingSymbolForBroker(newSymbol);
    setNewBrokerVersion(newSymbol);
    setShowBrokerModal(true);
  };

  const confirmSymbolWithBroker = () => {
    if (!newBrokerVersion.trim()) {
      setError("Broker version cannot be empty");
      return;
    }
    setSymbols([
      ...symbols,
      {
        id: `sym_${Date.now()}`,
        text: pendingSymbolForBroker,
        brokerVersion: newBrokerVersion,
        enabled: true,
      },
    ]);
    setNewSymbol("");
    setNewBrokerVersion("");
    setPendingSymbolForBroker("");
    setShowBrokerModal(false);
    setSuccess("Symbol added");
  };

  const removeSymbol = (id: string) => {
    setSymbols(symbols.filter((s) => s.id !== id));
  };

  const toggleSymbol = (id: string) => {
    setSymbols(
      symbols.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  // TP handlers
  const addTPOption = () => {
    if (!newTPOption.trim()) {
      setError("TP option cannot be empty");
      return;
    }
    setTpOptions([...tpOptions, newTPOption]);
    setNewTPOption("");
    setSuccess("TP option added");
  };

  const removeTPOption = (option: string) => {
    setTpOptions(tpOptions.filter((t) => t !== option));
  };

  // Ignore rules handlers
  const addIgnoreRule = () => {
    if (!newIgnoreRule.trim()) {
      setError("Ignore rule cannot be empty");
      return;
    }
    setIgnoreRules([...ignoreRules, newIgnoreRule]);
    setNewIgnoreRule("");
    setSuccess("Ignore rule added");
  };

  const removeIgnoreRule = (rule: string) => {
    setIgnoreRules(ignoreRules.filter((r) => r !== rule));
  };

  // AI Help handler
  const handleAIHelp = async () => {
    if (!aiDescription.trim()) {
      setError("Please describe your rule");
      return;
    }

    setAiLoading(true);
    setError("");

    try {
      // Placeholder: In production, this would call an LLM endpoint
      // For now, we'll simulate AI processing with mock data
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock AI response - in production, parse actual AI response
      const mockKeywords = ["BUY", "SELL", "ENTRY"];
      const mockSymbols = [{ text: "XAUUSD", brokerVersion: "XAUUSD" }];
      const mockTPOptions = ["TP1", "TP2", "TP3"];
      const mockIgnoreRules = ["No SL", "Demo"];

      // Merge with existing (avoiding duplicates)
      setKeywords([
        ...keywords,
        ...mockKeywords
          .filter(
            (k) =>
              !keywords.find((kw) => kw.text.toUpperCase() === k.toUpperCase()),
          )
          .map((k) => ({
            id: `kw_${Date.now()}_${k}`,
            text: k,
            type: "custom" as const,
          })),
      ]);

      mockSymbols.forEach((sym) => {
        if (!symbols.find((s) => s.text === sym.text)) {
          setSymbols((prev) => [
            ...prev,
            {
              id: `sym_${Date.now()}_${sym.text}`,
              text: sym.text,
              brokerVersion: sym.brokerVersion,
              enabled: true,
            },
          ]);
        }
      });

      setTpOptions((prev) => [
        ...prev,
        ...mockTPOptions.filter((tp) => !prev.includes(tp)),
      ]);

      setIgnoreRules((prev) => [
        ...prev,
        ...mockIgnoreRules.filter((ir) => !prev.includes(ir)),
      ]);

      setSuccess("AI has auto-filled the form based on your description!");
      setAiDescription("");
      setShowAIModal(false);
    } catch (err) {
      setError("Failed to process AI request");
    } finally {
      setAiLoading(false);
    }
  };

  // Save configuration
  const saveConfig = async () => {
    try {
      const response = await fetch("/api/parsing-rules/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keywords,
          symbols,
          tpOptions,
          ignoreRules,
          partialCloserRules,
        }),
      });

      if (response.ok) {
        setSuccess("Parsing rules saved successfully!");
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setError("Failed to save parsing rules");
      }
    } catch (err) {
      setError("Failed to save parsing rules");
    }
  };

  const updatePartialCloserRules = (tp: string, rules: TPCloserRule[]) => {
    setPartialCloserRules({
      ...partialCloserRules,
      [tp]: rules,
    });
  };

  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setStep(steps[currentStepIndex + 1].id as ParsingStep);
      setError("");
      setSuccess("");
    }
  };

  const goToPrevStep = () => {
    if (currentStepIndex > 0) {
      setStep(steps[currentStepIndex - 1].id as ParsingStep);
      setError("");
      setSuccess("");
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-2">
            <Activity className="h-8 w-8" />
            Parsing Rules
          </h1>
          <p className="text-muted-foreground">
            Configure keywords, symbols, and signal detection patterns
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert className="border-success bg-success/10">
            <CheckCircle className="h-4 w-4 text-success" />
            <AlertDescription className="text-success">
              {success}
            </AlertDescription>
          </Alert>
        )}

        {/* Step Indicator */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((s, idx) => (
            <div key={s.id} className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setStep(s.id as ParsingStep)}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-all shadow-sm",
                  step === s.id
                    ? "bg-gradient-to-r from-primary to-accent text-white shadow-primary/30"
                    : currentStepIndex > idx
                      ? "bg-success text-white"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {currentStepIndex > idx ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  idx + 1
                )}
              </button>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.description}</p>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-1 w-8 rounded-full transition-all",
                    currentStepIndex > idx ? "bg-success" : "bg-border",
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{steps.find((s) => s.id === step)?.label}</CardTitle>
            <CardDescription>
              {steps.find((s) => s.id === step)?.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Keywords */}
            {step === "keywords" && (
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Add keywords the system should look for. Not case-sensitive.
                    Supports multiple languages (English, Arabic, etc.).
                  </AlertDescription>
                </Alert>

                <Button
                  onClick={() => setShowAIModal(true)}
                  className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                  size="lg"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  AI Help: Describe Your Rule
                </Button>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Add New Keyword</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder='e.g., "Buy", "Entry", "متاح للدخول"'
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addKeyword()}
                    />
                    <Button
                      onClick={addKeyword}
                      size="sm"
                      className="gradient-primary text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Current Keywords ({keywords.length})
                  </label>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {keywords.map((keyword) => (
                      <div
                        key={keyword.id}
                        className="flex items-center justify-between rounded-lg border border-border p-3"
                      >
                        <div>
                          <p className="font-medium">{keyword.text}</p>
                          <p className="text-xs text-muted-foreground">
                            Type: {keyword.type}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeKeyword(keyword.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Symbols */}
            {step === "symbols" && (
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Choose which trading instruments to monitor. Only enabled
                    symbols will trigger signals.
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Add New Symbol</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., US30, XAUUSD (as it appears in channel)"
                      value={newSymbol}
                      onChange={(e) => setNewSymbol(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addSymbol()}
                    />
                    <Button
                      onClick={addSymbol}
                      size="sm"
                      className="gradient-primary text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    You'll be asked to provide the broker version (e.g., US30 →
                    DJI)
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Monitored Symbols ({symbols.filter((s) => s.enabled).length}
                    /{symbols.length})
                  </label>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {symbols.map((symbol) => (
                      <div
                        key={symbol.id}
                        className="flex items-center justify-between rounded-lg border border-border p-3"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <Checkbox
                            checked={symbol.enabled}
                            onCheckedChange={() => toggleSymbol(symbol.id)}
                          />
                          <div>
                            <span
                              className={cn(
                                "font-mono font-semibold",
                                symbol.enabled
                                  ? "text-foreground"
                                  : "text-muted-foreground line-through",
                              )}
                            >
                              {symbol.text}
                            </span>
                            <span className="ml-2 text-xs text-muted-foreground">
                              ({symbol.brokerVersion})
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeSymbol(symbol.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: TP Selection */}
            {step === "tp-selection" && (
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Define which take-profit levels the system should copy. When
                    selecting multiple TPs, configure the partial closing
                    percentage for each level.
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Add TP Option</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder='e.g., "TP1", "TP2", "All"'
                      value={newTPOption}
                      onChange={(e) => setNewTPOption(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addTPOption()}
                    />
                    <Button
                      onClick={addTPOption}
                      size="sm"
                      className="gradient-primary text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    TP Options ({tpOptions.length})
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {tpOptions.map((option) => (
                      <div
                        key={option}
                        className="flex items-center justify-between rounded-lg border border-border bg-card p-3 relative group"
                      >
                        <span className="font-medium text-sm">{option}</span>
                        <div className="flex gap-1">
                          {(tpOptions.length > 1 || option === "All") && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setSelectedTPForCloser(option);
                                setShowPartialCloserModal(true);
                              }}
                              className="h-6 w-6 p-0"
                              title="Configure partial closer rules"
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeTPOption(option)}
                            className="h-6 w-6 p-0"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partial Closer Rules Summary */}
                <Card className="bg-muted/50 border-border/50">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Partial Closer Rules Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {tpOptions
                      .filter((tp) => tpOptions.length > 1 || tp === "All")
                      .map((tp) => (
                        <div key={tp} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{tp}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedTPForCloser(tp);
                                setShowPartialCloserModal(true);
                              }}
                              className="h-7 text-xs"
                            >
                              Edit Rules
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {partialCloserRules[tp]?.map((rule, idx) => (
                              <div
                                key={idx}
                                className="text-xs bg-background/50 rounded px-2 py-1 border border-border"
                              >
                                {rule.tp}: {rule.closePercentage}%
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 4: Ignore Rules */}
            {step === "ignore-rules" && (
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Define criteria to ignore certain messages. Messages
                    matching these rules will not trigger signals. "Forwarded
                    from" is enabled by default.
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Add Ignore Rule</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder='e.g., "no SL", "demo", "test"'
                      value={newIgnoreRule}
                      onChange={(e) => setNewIgnoreRule(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addIgnoreRule()}
                    />
                    <Button
                      onClick={addIgnoreRule}
                      size="sm"
                      className="gradient-primary text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Current Ignore Rules ({ignoreRules.length})
                  </label>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {ignoreRules.map((rule) => (
                      <div
                        key={rule}
                        className="flex items-center justify-between rounded-lg border border-destructive/20 bg-destructive/5 p-3"
                      >
                        <span className="text-sm font-medium">{rule}</span>
                        {rule !== "Forwarded from" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeIgnoreRule(rule)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-3 justify-between">
          <Button
            variant="outline"
            onClick={goToPrevStep}
            disabled={currentStepIndex === 0}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {currentStepIndex === steps.length - 1 ? (
            <Button
              onClick={saveConfig}
              className="ml-auto gradient-primary text-white hover:shadow-lg"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Save Rules
            </Button>
          ) : (
            <Button
              onClick={goToNextStep}
              className="ml-auto gradient-primary text-white hover:shadow-lg"
            >
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* AI Help Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Rule Helper
              </CardTitle>
              <CardDescription>
                Describe your trading rule in natural language and AI will fill
                in the details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Describe Your Rule
                </label>
                <textarea
                  placeholder="Example: I want to monitor channels for buy signals on gold. Look for 'BUY', 'Entry' or 'Go' keywords when the symbol is US30 or XAU/USD. Ignore messages that don't have stop loss..."
                  value={aiDescription}
                  onChange={(e) => setAiDescription(e.target.value)}
                  className="w-full min-h-32 rounded-lg border border-border bg-background p-3 text-sm resize-none"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setShowAIModal(false);
                    setAiDescription("");
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAIHelp}
                  disabled={aiLoading || !aiDescription.trim()}
                  className="flex-1 gradient-primary text-white"
                >
                  {aiLoading ? (
                    <>
                      <Activity className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Auto-Fill Form
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Broker Version Modal */}
      {showBrokerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Broker Version</CardTitle>
              <CardDescription>
                What is the symbol on your broker for "{pendingSymbolForBroker}
                "?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Broker Symbol</label>
                <Input
                  placeholder="e.g., DJI for US30, XAUUSD.vnw for XAUUSD"
                  value={newBrokerVersion}
                  onChange={(e) => setNewBrokerVersion(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && confirmSymbolWithBroker()
                  }
                />
                <p className="text-xs text-muted-foreground">
                  This helps map channel symbols to your broker's naming
                  convention
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setShowBrokerModal(false);
                    setPendingSymbolForBroker("");
                    setNewBrokerVersion("");
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmSymbolWithBroker}
                  className="flex-1 gradient-primary text-white"
                  disabled={!newBrokerVersion.trim()}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Symbol
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Partial Closer Rules Modal */}
      {showPartialCloserModal && selectedTPForCloser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>
                Partial Closer Rules for {selectedTPForCloser}
              </CardTitle>
              <CardDescription>
                Configure what percentage to close at each take-profit level
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {partialCloserRules[selectedTPForCloser]?.map((rule, idx) => (
                  <div key={idx} className="space-y-2">
                    <label className="text-sm font-medium">{rule.tp}</label>
                    <div className="flex gap-2 items-center">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={rule.closePercentage}
                        onChange={(e) => {
                          const newRules = [
                            ...(partialCloserRules[selectedTPForCloser] || []),
                          ];
                          newRules[idx] = {
                            ...rule,
                            closePercentage: parseInt(e.target.value) || 0,
                          };
                          updatePartialCloserRules(
                            selectedTPForCloser,
                            newRules,
                          );
                        }}
                        className="flex-1"
                      />
                      <span className="text-sm text-muted-foreground">%</span>
                    </div>
                  </div>
                ))}
              </div>
              <Alert className="bg-muted/50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  Total:{" "}
                  {partialCloserRules[selectedTPForCloser]?.reduce(
                    (sum, r) => sum + r.closePercentage,
                    0,
                  ) || 0}
                  %
                </AlertDescription>
              </Alert>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setShowPartialCloserModal(false);
                    setSelectedTPForCloser("");
                  }}
                  className="flex-1 gradient-primary text-white"
                >
                  Done
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </Layout>
  );
}
