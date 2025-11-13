import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, User, Phone, Briefcase, Globe } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { sendEmail } from "@/lib/email";

const GetStarted = () => {
    const initialState = {
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
        website: "",
        role: "",
        message: ""
    };
    const [formData, setFormData] = useState(initialState);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            await sendEmail("getStarted", formData);
            toast({
                title: "Details submitted successfully",
                description: "Our team will reach out shortly.",
            });
            setFormData(initialState);
        } catch (error) {
            console.error("Error submitting details:", error);
            toast({
                title: "Submission failed",
                description: "Please try again or contact us directly.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-accent">
            <div className="bg-card p-8 rounded-lg shadow-lg w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-center mb-6">Get Started</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 h-5 w-5 text-primary" />
                            <Input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Your full name"
                                required
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-primary" />
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                required
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium mb-2">
                            Phone Number
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3.5 h-5 w-5 text-primary" />
                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Your phone number"
                                required
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="companyName" className="block text-sm font-medium mb-2">
                            Company Name
                        </label>
                        <div className="relative">
                            <Briefcase className="absolute left-3 top-3.5 h-5 w-5 text-primary" />
                            <Input
                                id="companyName"
                                name="companyName"
                                type="text"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Your company name"
                                required
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="website" className="block text-sm font-medium mb-2">
                            Website
                        </label>
                        <div className="relative">
                            <Globe className="absolute left-3 top-3.5 h-5 w-5 text-primary" />
                            <Input
                                id="website"
                                name="website"
                                type="url"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://yourwebsite.com"
                                required
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="role" className="block text-sm font-medium mb-2">
                            Your Role
                        </label>
                        <Input
                            id="role"
                            name="role"
                            type="text"
                            value={formData.role}
                            onChange={handleChange}
                            placeholder="Your job title"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                            Message
                        </label>
                        <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project"
                            rows={4}
                            required
                        />
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default GetStarted;
