import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import emailjs from "@emailjs/browser";
import { toast } from "@/components/ui/use-toast";

const Careers = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showApplyForm, setShowApplyForm] = useState(false);

    // For the page section animation
    const sectionRef = useRef<HTMLDivElement>(null);

    // For the application form modal
    const applyFormRef = useRef<HTMLFormElement>(null);
    const [isApplying, setIsApplying] = useState(false);
    const [isApplied, setIsApplied] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const handleApplySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsApplying(true);
        try {
            const result = await emailjs.sendForm(
                'service_226r9io',
                'template_xtkxvgr',
                applyFormRef.current,
                'fcjEy6gtr_yqAOTeT'
            );
            console.log("Application sent successfully:", result.text);
            setIsApplying(false);
            setIsApplied(true);
            toast({
                title: "Application Sent!",
                description: "Thank you for applying. We will get back to you soon.",
                variant: "default",
            });
            // Reset and close form after a delay
            setTimeout(() => {
                setIsApplied(false);
                setShowApplyForm(false);
                if (applyFormRef.current) {
                    applyFormRef.current.reset();
                }
            }, 5000);
        } catch (error) {
            console.error("Error sending application:", error);
            setIsApplying(false);
            toast({
                title: "Error",
                description: "There was an error sending your application. Please try again later.",
                variant: "destructive",
            });
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-accent">
                <div className="container px-4 mx-auto">
                    <div
                        className={cn(
                            "max-w-3xl mx-auto text-center space-y-6 transition-all duration-1000",
                            isVisible ? "opacity-100" : "opacity-0 translate-y-10"
                        )}
                    >
                        <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-2">
                            CAREERS
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
                            Join Our Team
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Explore exciting career opportunities at 6soft Ltd and help drive innovation in AI.
                        </p>
                    </div>
                </div>
            </section>

            {/* Job Listing Section */}
            <section ref={sectionRef} className="py-24">
                <div className="container px-4 mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        {/* Job Details */}
                        <div
                            className={cn(
                                "space-y-8 transition-all duration-700",
                                isVisible ? "opacity-100" : "opacity-0 translate-x-[20px]"
                            )}
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold">
                                AI Developer
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Full Job Description
                            </p>

                            {/* Job Responsibilities */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Job Responsibilities</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    <li>Develop, implement, and optimize AI models using machine learning and deep learning techniques.</li>
                                    <li>Collaborate with data scientists, software engineers, and domain experts to build AI-driven applications.</li>
                                    <li>Design and deploy scalable AI/ML pipelines in cloud and on-premise environments.</li>
                                    <li>Perform data preprocessing, feature engineering, and model training for various use cases.</li>
                                    <li>Integrate AI models into existing products and services, ensuring seamless functionality.</li>
                                    <li>Work with Hugging Face Transformers, AI Agents, and other modern NLP frameworks to develop and fine-tune language models.</li>
                                    <li>Stay updated with the latest advancements in AI, ML, NLP, and computer vision.</li>
                                    <li>Debug, test, and improve AI models for accuracy, efficiency, and reliability.</li>
                                </ul>
                            </div>

                            {/* Required Skills & Qualifications */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Required Skills &amp; Qualifications</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    <li>Bachelor's/Master’s/PhD in Computer Science, AI, Machine Learning, or a related field.</li>
                                    <li>Proficiency in Python and ML frameworks such as TensorFlow, PyTorch, or Scikit-learn.</li>
                                    <li>Experience with deep learning architectures (CNNs, RNNs, Transformers, etc.).</li>
                                    <li>Strong understanding of data structures, algorithms, and software engineering principles.</li>
                                    <li>Knowledge of cloud platforms (AWS, GCP, Azure) for AI model deployment.</li>
                                    <li>Experience with APIs, RESTful services, and AI model integration.</li>
                                    <li>Familiarity with large-scale datasets, SQL/NoSQL databases, and data processing techniques.</li>
                                    <li>Hands-on experience with Hugging Face AI models, transformers, and AI agents.</li>
                                    <li>Excellent problem-solving, analytical, and teamwork skills.</li>
                                </ul>
                            </div>

                            {/* Preferred Qualifications */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Preferred Qualifications</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    <li>Experience with Natural Language Processing (NLP), Computer Vision, or Reinforcement Learning.</li>
                                    <li>Knowledge of AI ethics, fairness, and bias mitigation techniques.</li>
                                    <li>Hands-on experience with MLOps tools like MLflow, Kubeflow, or TensorBoard.</li>
                                    <li>Familiarity with big data tools such as Apache Spark, Hadoop, or Databricks.</li>
                                    <li>Experience in building and deploying AI agents using frameworks like LangChain or AutoGPT.</li>
                                </ul>
                            </div>

                            {/* What We Offer */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">What We Offer</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    <li>Competitive salary and performance-based incentives.</li>
                                    <li>Flexible work arrangements, including remote options.</li>
                                    <li>Opportunities for professional growth and learning.</li>
                                    <li>Collaborative and inclusive work environment.</li>
                                    <li>Access to state-of-the-art AI/ML tools and cloud computing resources.</li>
                                </ul>
                            </div>

                            {/* Summary */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Summary</h3>
                                <p className="text-muted-foreground text-lg">
                                    As an AI Developer, you will be instrumental in designing and implementing advanced AI solutions that leverage deep learning and machine learning techniques. Your role will focus on software and application development using languages such as Python and Java, along with frameworks like TensorFlow. You will utilize your expertise in SQL and NoSQL databases to analyze data and deploy robust APIs. Your knowledge of cloud services like AWS and Azure will enhance our capabilities in developing scalable AI applications. Join us to drive innovation and contribute to cutting-edge projects in a collaborative environment.
                                </p>
                            </div>

                            {/* Additional Job Details */}
                            <div className="space-y-2">
                                <p className="text-muted-foreground text-lg"><strong>Job Type:</strong> Permanent</p>
                                <p className="text-muted-foreground text-lg"><strong>Pay:</strong> £34,445.00-£40,375.00 per year</p>
                                <p className="text-muted-foreground text-lg"><strong>Schedule:</strong> Monday to Friday</p>
                                <p className="text-muted-foreground text-lg"><strong>Work Authorisation:</strong> United Kingdom (required)</p>
                                <p className="text-muted-foreground text-lg"><strong>Work Location:</strong> Hybrid remote in Romford, RM6 4LJ</p>
                                <p className="text-muted-foreground text-lg"><strong>Reference ID:</strong> 2025/AID/31</p>
                            </div>

                            {/* Apply Now Button */}
                            <div className="pt-4">
                                <Button className="rounded-full" onClick={() => setShowApplyForm(true)}>
                                    Apply Now
                                </Button>
                            </div>
                        </div>

                        {/* Image Section */}
                        <div
                            className={cn(
                                "transition-all duration-700",
                                isVisible ? "opacity-100" : "opacity-0 translate-x-[-20px]"
                            )}
                        >
                            <div className="relative">
                                <div className="aspect-video rounded-2xl overflow-hidden bg-accent">
                                    <img
                                        src="https://images.unsplash.com/photo-1556155092-8707de31f9c4?auto=format&fit=crop&w=2070&q=80"
                                        alt="Career opportunity at 6soft Ltd"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Apply Now Modal */}
            {/* Apply Now Modal */}
            {showApplyForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-card rounded-lg p-8 border border-border shadow-lg w-full max-w-lg relative">
                        <button
                            onClick={() => setShowApplyForm(false)}
                            className="absolute top-4 right-4 text-muted-foreground hover:text-primary"
                        >
                            &times;
                        </button>
                        <h2 className="text-2xl font-bold mb-6">Apply for AI Developer</h2>
                        {/* Note regarding CV */}
                        <p className="text-muted-foreground text-sm mb-4">
                            Please send your updated CV to{" "}
                            <a
                                href="mailto:careers@6soft.co.uk"
                                className="text-primary underline"
                            >
                                careers@6soft.co.uk
                            </a>
                            .
                        </p>
                        {isApplied ? (
                            <div className="flex flex-col items-center justify-center p-8 text-center">
                                <p className="text-lg font-medium mb-2">Application Sent!</p>
                                <p className="text-muted-foreground mb-6">
                                    Thank you for applying. We will get back to you soon.
                                </p>
                            </div>
                        ) : (
                            <form
                                ref={applyFormRef}
                                onSubmit={handleApplySubmit}
                                className="space-y-6"
                            >
                                <div>
                                    <label
                                        htmlFor="applicant_name"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Name
                                    </label>
                                    <Input
                                        id="applicant_name"
                                        name="user_name"
                                        placeholder="Your full name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="applicant_email"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Email
                                    </label>
                                    <Input
                                        id="applicant_email"
                                        name="user_email"
                                        type="email"
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="cover_letter"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Cover Letter
                                    </label>
                                    <Textarea
                                        id="cover_letter"
                                        name="message"
                                        placeholder="Tell us why you're the perfect fit"
                                        rows={5}
                                        required
                                    />
                                </div>
                                {/* Hidden field for job title */}
                                <input type="hidden" name="job_title" value="AI Developer" />
                                <Button type="submit" className="w-full" disabled={isApplying}>
                                    {isApplying ? "Submitting..." : "Submit Application"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            )}

        </div>
    );
};

export default Careers;
