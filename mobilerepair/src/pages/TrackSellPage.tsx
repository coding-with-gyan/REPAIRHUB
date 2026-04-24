import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useSellStore } from "@/store/sellStore";
import { useLangStore } from "@/store/langStore";
import { Search, Package, Clock, CheckCircle, XCircle, IndianRupee, Smartphone, ThumbsUp, ThumbsDown } from "lucide-react";

const TrackSellPage = () => {
  const navigate = useNavigate();
  const { listings, acceptOffer, rejectOffer } = useSellStore();
  const { t, lang } = useLangStore();
  const [trackingId, setTrackingId] = useState("");
  const [email, setEmail] = useState("");
  const [searchResult, setSearchResult] = useState<typeof listings[0] | null>(null);
  const [emailResults, setEmailResults] = useState<typeof listings | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [activeTab, setActiveTab] = useState<"id" | "email">("id");
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [actionDone, setActionDone] = useState<"accepted" | "rejected" | null>(null);

  const statusConfig = {
    pending:    { label: t("pendingReview"), icon: Clock,        color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    reviewed:   { label: t("reviewed"),      icon: Package,      color: "bg-blue-100 text-blue-700 border-blue-200" },
    offer_made: { label: t("offerMade"),     icon: IndianRupee,  color: "bg-purple-100 text-purple-700 border-purple-200" },
    accepted:   { label: t("accepted"),      icon: CheckCircle,  color: "bg-green-100 text-green-700 border-green-200" },
    rejected:   { label: t("rejected"),      icon: XCircle,      color: "bg-red-100 text-red-700 border-red-200" },
  };

  const handleSearchById = () => {
    const found = listings.find((l) => l.id === trackingId.trim());
    if (found) { setSearchResult(found); setNotFound(false); setActionDone(null); }
    else { setSearchResult(null); setNotFound(true); }
  };

  const handleSearchByEmail = () => {
    const found = listings.filter((l) => l.sellerEmail.toLowerCase() === email.trim().toLowerCase());
    if (found.length > 0) { setEmailResults(found); setNotFound(false); }
    else { setEmailResults(null); setNotFound(true); }
  };

  const handleAccept = async () => {
    if (!searchResult) return;
    await acceptOffer(searchResult.id);
    setActionDone("accepted");
    setShowAcceptDialog(false);
    setSearchResult({ ...searchResult, status: "accepted" });
  };

  const handleReject = async () => {
    if (!searchResult) return;
    await rejectOffer(searchResult.id);
    setActionDone("rejected");
    setShowRejectDialog(false);
    setSearchResult({ ...searchResult, status: "rejected" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {t("trackSell")}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">{t("trackSell")}</h1>
            <p className="text-muted-foreground">{t("trackSellDesc")}</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">

            {/* Tabs */}
            <div className="flex gap-2 bg-muted rounded-xl p-1">
              <button onClick={() => { setActiveTab("id"); setNotFound(false); setSearchResult(null); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "id" ? "bg-card shadow text-foreground" : "text-muted-foreground"}`}>
                {t("searchById")}
              </button>
              <button onClick={() => { setActiveTab("email"); setNotFound(false); setEmailResults(null); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "email" ? "bg-card shadow text-foreground" : "text-muted-foreground"}`}>
                {t("searchByEmail")}
              </button>
            </div>

            {activeTab === "id" && (
              <div className="flex gap-3">
                <Input placeholder={t("enterListingId")} value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearchById()} className="flex-1" />
                <Button onClick={handleSearchById} className="gradient-primary">
                  <Search className="w-4 h-4 mr-2" /> {t("search")}
                </Button>
              </div>
            )}

            {activeTab === "email" && (
              <div className="flex gap-3">
                <Input type="email" placeholder={t("enterEmail")} value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearchByEmail()} className="flex-1" />
                <Button onClick={handleSearchByEmail} className="gradient-primary">
                  <Search className="w-4 h-4 mr-2" /> {t("search")}
                </Button>
              </div>
            )}

            {notFound && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                <XCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-red-700">{t("noResults")}</p>
                <p className="text-xs text-red-600 mt-1">{t("checkAndRetry")}</p>
              </div>
            )}

            {emailResults && (
              <div className="space-y-3">
                <p className="text-sm font-semibold">{emailResults.length} {t("requestsFound")}</p>
                {emailResults.map((l) => {
                  const cfg = statusConfig[l.status];
                  const Icon = cfg.icon;
                  return (
                    <button key={l.id} onClick={() => { setSearchResult(l); setEmailResults(null); setActionDone(null); }}
                      className="w-full bg-muted/50 hover:bg-muted border border-border rounded-xl p-4 text-left transition-all">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-mono text-xs text-primary">{l.id}</p>
                        <Badge className={cfg.color}><Icon className="w-3 h-3 mr-1" />{cfg.label}</Badge>
                      </div>
                      <p className="text-sm font-semibold">{l.brand} {l.model} ({l.storage})</p>
                      <p className="text-xs text-muted-foreground">{t("submittedOn")}: {l.createdAt} · {t("askingLabel")}: ₹{l.askingPrice.toLocaleString()}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {searchResult && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {emailResults === null && activeTab === "email" && (
                  <button onClick={() => { setSearchResult(null); handleSearchByEmail(); }}
                    className="text-xs text-primary hover:underline flex items-center gap-1">{t("backToResults")}</button>
                )}

                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">{t("listingId")}</p>
                    <p className="font-mono font-semibold text-primary">{searchResult.id}</p>
                  </div>
                  <Badge className={statusConfig[searchResult.status].color}>
                    {(() => { const Icon = statusConfig[searchResult.status].icon; return <Icon className="w-3 h-3 mr-1" />; })()}
                    {statusConfig[searchResult.status].label}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-muted-foreground text-xs">{t("sellerName")}</p><p className="font-medium">{searchResult.sellerName}</p></div>
                  <div><p className="text-muted-foreground text-xs">{t("phone")}</p><p className="font-medium">{searchResult.sellerPhone}</p></div>
                  <div><p className="text-muted-foreground text-xs">{t("device")}</p><p className="font-medium">{searchResult.brand} {searchResult.model}</p></div>
                  <div><p className="text-muted-foreground text-xs">{t("storage")}</p><p className="font-medium">{searchResult.storage}</p></div>
                  <div><p className="text-muted-foreground text-xs">{t("conditionLabelShort")}</p><p className="font-medium capitalize">{searchResult.condition}</p></div>
                  <div><p className="text-muted-foreground text-xs">{t("submittedOn")}</p><p className="font-medium">{searchResult.createdAt}</p></div>
                </div>

                <div>
                  <p className="text-muted-foreground text-xs mb-1">{t("description")}</p>
                  <p className="text-sm bg-muted/50 rounded-lg p-3">{searchResult.description}</p>
                </div>

                {/* Price comparison */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">{t("yourAskingPrice")}</p>
                    <p className="text-2xl font-bold text-orange-600">₹{searchResult.askingPrice.toLocaleString()}</p>
                  </div>
                  {searchResult.adminOffer > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <p className="text-xs text-muted-foreground mb-1">{t("ourOffer")}</p>
                      <p className="text-2xl font-bold text-green-600">₹{searchResult.adminOffer.toLocaleString()}</p>
                    </div>
                  )}
                </div>

                {/* ── OFFER MADE — show Accept / Reject ── */}
                {searchResult.status === "offer_made" && (
                  <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-5 space-y-4">
                    <div className="text-center">
                      <IndianRupee className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <p className="text-lg font-bold text-purple-700">
                        {lang === "hi" ? "🎉 हमने आपको ऑफर दिया है!" : "🎉 We have made you an offer!"}
                      </p>
                      <p className="text-sm text-purple-600 mt-1">
                        {lang === "hi"
                          ? `हम आपका फोन ₹${searchResult.adminOffer.toLocaleString()} में खरीदना चाहते हैं।`
                          : `We want to buy your phone for ₹${searchResult.adminOffer.toLocaleString()}.`}
                      </p>
                    </div>
                    <p className="text-xs text-center text-muted-foreground">
                      {lang === "hi" ? "क्या आप यह ऑफर स्वीकार करना चाहते हैं?" : "Do you want to accept this offer?"}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <Button onClick={() => setShowRejectDialog(true)} variant="outline"
                        className="border-red-300 text-red-600 hover:bg-red-50">
                        <ThumbsDown className="w-4 h-4 mr-2" />
                        {lang === "hi" ? "नहीं, अस्वीकार करें" : "No, Reject"}
                      </Button>
                      <Button onClick={() => setShowAcceptDialog(true)}
                        className="bg-green-600 hover:bg-green-700 text-white">
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        {lang === "hi" ? "हाँ, स्वीकार करें" : "Yes, Accept"}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Accepted */}
                {searchResult.status === "accepted" && (
                  <div className="bg-green-50 border border-green-300 rounded-2xl p-5 text-center">
                    <CheckCircle className="w-10 h-10 text-green-600 mx-auto mb-2" />
                    <p className="text-lg font-bold text-green-700">
                      {lang === "hi" ? "✅ ऑफर स्वीकार किया गया!" : "✅ Offer Accepted!"}
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      {lang === "hi"
                        ? "हमारी टीम जल्द ही आपसे संपर्क करेगी और फोन पिकअप करेगी।"
                        : "Our team will contact you soon to pick up your phone and pay you."}
                    </p>
                    <p className="text-xl font-bold text-green-700 mt-3">
                      ₹{searchResult.adminOffer.toLocaleString()}
                    </p>
                  </div>
                )}

                {/* Rejected */}
                {searchResult.status === "rejected" && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
                    <XCircle className="w-10 h-10 text-red-500 mx-auto mb-2" />
                    <p className="text-lg font-bold text-red-700">
                      {lang === "hi" ? "ऑफर अस्वीकार किया गया" : "Offer Rejected"}
                    </p>
                    <p className="text-sm text-red-600 mt-1">
                      {lang === "hi"
                        ? "आपने हमारा ऑफर अस्वीकार कर दिया। कोई और सहायता के लिए संपर्क करें।"
                        : "You have rejected our offer. Contact us if you change your mind."}
                    </p>
                  </div>
                )}

                {/* Pending */}
                {searchResult.status === "pending" && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                    <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-blue-700">{t("underReview")}</p>
                    <p className="text-xs text-blue-600 mt-1">{t("underReviewDesc")}</p>
                  </div>
                )}

                {searchResult.images && searchResult.images.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">{t("uploadedPhotos")}</p>
                    <div className="flex flex-wrap gap-2">
                      {searchResult.images.map((img, i) => (
                        <img key={i} src={img} className="w-20 h-20 rounded-xl object-cover border border-border shadow-sm" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <Button variant="outline" onClick={() => navigate("/sell")}>
              <Smartphone className="w-4 h-4 mr-2" /> {t("sellAnotherDevice")}
            </Button>
          </div>
        </div>
      </main>
      <Footer />

      {/* Accept Confirmation Dialog */}
      <Dialog open={showAcceptDialog} onOpenChange={setShowAcceptDialog}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="text-green-600 flex items-center justify-center gap-2">
              <ThumbsUp className="w-5 h-5" />
              {lang === "hi" ? "ऑफर स्वीकार करें?" : "Accept Offer?"}
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-3xl font-bold text-green-600">₹{searchResult?.adminOffer.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">
              {lang === "hi"
                ? "एक बार स्वीकार करने के बाद हमारी टीम आपसे संपर्क करेगी।"
                : "Once accepted, our team will contact you for pickup and payment."}
            </p>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowAcceptDialog(false)}>
              {lang === "hi" ? "रद्द करें" : "Cancel"}
            </Button>
            <Button onClick={handleAccept} className="bg-green-600 hover:bg-green-700 text-white">
              <ThumbsUp className="w-4 h-4 mr-2" />
              {lang === "hi" ? "हाँ, स्वीकार करें" : "Yes, Accept"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Confirmation Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="text-red-600 flex items-center justify-center gap-2">
              <ThumbsDown className="w-5 h-5" />
              {lang === "hi" ? "ऑफर अस्वीकार करें?" : "Reject Offer?"}
            </DialogTitle>
          </DialogHeader>
          <div className="py-3">
            <p className="text-sm text-muted-foreground">
              {lang === "hi"
                ? "क्या आप सच में यह ऑफर अस्वीकार करना चाहते हैं?"
                : "Are you sure you want to reject this offer?"}
            </p>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              {lang === "hi" ? "वापस जाएं" : "Go Back"}
            </Button>
            <Button onClick={handleReject} variant="destructive">
              <ThumbsDown className="w-4 h-4 mr-2" />
              {lang === "hi" ? "हाँ, अस्वीकार करें" : "Yes, Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TrackSellPage;
