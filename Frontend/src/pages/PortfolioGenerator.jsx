import { useState } from "react";
import { Globe, ArrowRight, ArrowLeft, Check, ExternalLink, Sparkles, AlertCircle } from "lucide-react";

const initialFormData = {
  companyName: "",
  description: "",
  address: "",
  phone: "",
  email: "",
  twitter: "",
  linkedin: "",
  instagram: "",
  logo: null,
};

const initialErrors = {
  email: "",
  phone: "",
  twitter: "",
  linkedin: "",
  instagram: "",
};

export default function PortfolioGenerator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState("");

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  // Validation functions
  const validateEmail = (email) => {
    if (!email) return "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) ? "" : "Please enter a valid email address";
  };

  const validatePhone = (phone) => {
    if (!phone) return "";
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) return "Please enter a valid phone number";
    if (phone.replace(/\D/g, "").length < 10) return "Phone number must have at least 10 digits";
    return "";
  };

  const validateUrl = (url, platform) => {
    if (!url) return "";
    try {
      const urlObj = new URL(url);
      if (!urlObj.protocol.startsWith("http")) return "URL must start with http:// or https://";

      const platformDomains = {
        twitter: ["twitter.com", "x.com"],
        linkedin: ["linkedin.com"],
        instagram: ["instagram.com"],
      };

      const validDomains = platformDomains[platform];
      if (!validDomains.some((d) => urlObj.hostname.includes(d))) {
        return `Please enter a valid ${platform.charAt(0).toUpperCase() + platform.slice(1)} URL`;
      }

      return "";
    } catch {
      return "Please enter a valid URL (e.g., https://twitter.com/username)";
    }
  };

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    let error = "";
    if (field === "email") error = validateEmail(value);
    else if (field === "phone") error = validatePhone(value);
    else if (["twitter", "linkedin", "instagram"].includes(field)) error = validateUrl(value, field);

    if (field in errors) setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const canProceed = () => {
    if (step === 1) return formData.companyName && formData.description;
    if (step === 2) return formData.email && !errors.email && !errors.phone;
    if (step === 3) return !errors.twitter && !errors.linkedin && !errors.instagram;
    return false;
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    const token = localStorage.getItem("token");

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });

      const res = await fetch("https://brandforgebackend.onrender.com/api/portfolio", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      if (res.status === 403) {
        window.location.href = "/pricing";
        return;
      }

      const result = await res.json();
      setGeneratedUrl(result.portfolioUrl);
      setIsComplete(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }

    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Build Your Portfolio Website
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create a stunning one-page portfolio website in minutes with our guided wizard.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {!isComplete ? (
            <>
              {/* Progress */}
              <div className="mb-8 animate-fade-up">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Step {step} of {totalSteps}</span>
                  <span className="text-primary font-medium">{Math.round(progress)}% Complete</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div className="bg-primary h-2 transition-all" style={{ width: `${progress}%` }}></div>
                </div>
              </div>

              {/* Form Card */}
              <div className="bg-card border border-border rounded-2xl shadow-card animate-fade-up stagger-1 p-6">
                {/* Step 1 */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h2 className="text-xl font-semibold text-foreground mb-2">Company Information</h2>
                      <p className="text-muted-foreground">Tell us about your business</p>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="companyName" className="block text-sm font-medium text-foreground">Company Name *</label>
                      <input
                        id="companyName"
                        type="text"
                        placeholder="Enter your company name"
                        value={formData.companyName}
                        onChange={(e) => updateFormData("companyName", e.target.value)}
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="description" className="block text-sm font-medium text-foreground">Business Description *</label>
                      <textarea
                        id="description"
                        placeholder="Describe what your business does and what makes it unique..."
                        value={formData.description}
                        onChange={(e) => updateFormData("description", e.target.value)}
                        rows={5}
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="logo" className="block text-sm font-medium text-foreground">Company Logo (PNG/JPG)</label>
                      <input
                        id="logo"
                        type="file"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={(e) => setFormData((prev) => ({ ...prev, logo: e.target.files ? e.target.files[0] : null }))}
                        className="w-full border rounded-md px-3 py-2"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h2 className="text-xl font-semibold text-foreground mb-2">Contact Details</h2>
                      <p className="text-muted-foreground">How can customers reach you?</p>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="address" className="block text-sm font-medium text-foreground">Business Address</label>
                      <input
                        id="address"
                        placeholder="123 Main St, City, Country"
                        value={formData.address}
                        onChange={(e) => updateFormData("address", e.target.value)}
                        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground">Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                        className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50 ${errors.phone ? "border-red-500" : ""}`}
                      />
                      {errors.phone && (
                        <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                          <AlertCircle className="h-4 w-4" />
                          <span>{errors.phone}</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-foreground">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="contact@company.com"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50 ${errors.email ? "border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                          <AlertCircle className="h-4 w-4" />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h2 className="text-xl font-semibold text-foreground mb-2">Social Media Links</h2>
                      <p className="text-muted-foreground">Connect your social profiles (optional)</p>
                    </div>
                    {["twitter", "linkedin", "instagram"].map((platform) => (
                      <div className="space-y-2" key={platform}>
                        <label htmlFor={platform} className="block text-sm font-medium text-foreground">
                          {platform.charAt(0).toUpperCase() + platform.slice(1)}
                        </label>
                        <input
                          id={platform}
                          placeholder={`https://${platform}.com/yourhandle`}
                          value={formData[platform]}
                          onChange={(e) => updateFormData(platform, e.target.value)}
                          className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-primary/50 ${errors[platform] ? "border-red-500" : ""}`}
                        />
                        {errors[platform] && (
                          <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                            <AlertCircle className="h-4 w-4" />
                            <span>{errors[platform]}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t border-border">
                  {step > 1 ? (
                    <button
                      className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-muted transition"
                      onClick={() => setStep(step - 1)}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : <div />}

                  {step < totalSteps ? (
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-md hover:opacity-90 transition"
                      onClick={() => setStep(step + 1)}
                      disabled={!canProceed()}
                    >
                      Next
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </button>
                  ) : (
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-md hover:opacity-90 transition"
                      onClick={handleGenerate}
                      disabled={isGenerating || !canProceed()}
                    >
                      <Sparkles className="h-4 w-4" />
                      {isGenerating ? "Generating..." : "Generate Portfolio"}
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-card border border-border rounded-2xl shadow-card animate-scale-in p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Check className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Your Portfolio is Ready!</h2>
              <p className="text-muted-foreground mb-6">
                We've created a beautiful one-page portfolio for {formData.companyName}.
              </p>
              <div className="bg-muted rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-1">Your portfolio URL:</p>
                <p className="text-primary font-medium break-all">{generatedUrl}</p>
              </div>
              <div className="border border-border rounded-xl overflow-hidden mb-8">
                <div className="bg-gradient-primary h-24 flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-white">{formData.companyName}</span>
                </div>
                <div className="p-4 bg-card">
                  <p className="text-sm text-muted-foreground line-clamp-2">{formData.description}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={generatedUrl} target="_blank" rel="noopener noreferrer">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-md hover:opacity-90 transition">
                    <ExternalLink className="h-4 w-4" />
                    Visit Portfolio
                  </button>
                </a>
                <button
                  className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-muted transition"
                  onClick={() => {
                    setIsComplete(false);
                    setStep(1);
                    setFormData(initialFormData);
                    setErrors(initialErrors);
                  }}
                >
                  Create Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}