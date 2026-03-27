import { useState } from "react";
import { Palette, Sparkles, Download, RefreshCw } from "lucide-react";

export default function LogoGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [brandGoals, setBrandGoals] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [logoUrl, setLogoUrl] = useState(null);

  const handleGenerate = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token || token === "null" || token === "undefined") {
        alert("Please login to use this feature");
        window.location.href = "/";
        return;
      }

      setIsGenerating(true);

      const res = await fetch(
        "https://brandforgebackend.onrender.com/api/logo-gemini/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ companyName, description, brandGoals }),
        }
      );

      const data = await res.json();

      if (res.status === 403) {
        window.location.href = "/pricing";
        return;
      }

      if (res.ok && data.logo) {
        setLogoUrl(data.logo);
        setShowResults(true);
      } else {
        alert(data.message || "Logo generation failed!");
      }
    } catch (err) {
      console.log(err);
      alert("Logo generation failed! Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Create Your Perfect Logo
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe your brand and let our AI generate unique, professional logos tailored to your vision.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-up stagger-1">
          <div className="p-6 space-y-6 bg-white rounded-xl shadow-md border border-gray-200">
            <div className="space-y-2">
              <label htmlFor="companyName" className="block font-medium text-gray-700">
                Company Name *
              </label>
              <input
                id="companyName"
                type="text"
                placeholder="Enter your company name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="block font-medium text-gray-700">
                Business Description *
              </label>
              <textarea
                id="description"
                placeholder="Describe what your business does, your industry, and target audience..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="brandGoals" className="block font-medium text-gray-700">
                Brand Goals (Optional)
              </label>
              <textarea
                id="brandGoals"
                placeholder="What feeling or message do you want your logo to convey? (e.g., professional, friendly, innovative)"
                value={brandGoals}
                onChange={(e) => setBrandGoals(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!companyName || !description || isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white py-2 rounded-lg hover:opacity-90 shadow-md transition"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  Generating Logos...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Generate Logo
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {showResults && logoUrl && (
          <div className="text-center mt-10">
            <h2 className="text-xl font-bold mb-4">Your Generated Logo</h2>
            <img
              src={logoUrl}
              alt="Generated Logo"
              className="w-72 mx-auto rounded-xl shadow-lg"
            />
            <a href={logoUrl} download={`${companyName}-logo.png`}>
              <button className="mt-4 flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
                <Download className="h-4 w-4" />
                Download Logo
              </button>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}