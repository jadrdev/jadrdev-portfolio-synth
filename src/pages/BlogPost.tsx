import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { postQuery } from "@/lib/blogQueries";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Loader2 } from "lucide-react";
import { SEO, SITE_URL } from "@/components/SEO";
import WhatsAppButton from "@/components/WhatsAppButton";

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>();

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { data: post, isLoading, error } = useQuery({
        ...postQuery(slug ?? ""),
        enabled: !!slug,
    });

    const formatDate = (dateString?: string) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <SEO title="Cargando..." description="Cargando artículo..." noindex />
                <Navbar />
                <div className="flex-grow flex justify-center items-center">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                </div>
                <Footer />
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="min-h-screen flex flex-col">
                <SEO title="Artículo no encontrado" description="El artículo que buscas no existe." noindex />
                <Navbar />
                <div className="flex-grow flex flex-col justify-center items-center p-4 text-center">
                    <h1 className="text-3xl font-bold mb-4">Artículo no encontrado</h1>
                    <p className="text-muted-foreground mb-8">
                        Lo sentimos, no pudimos encontrar el artículo que buscas.
                    </p>
                    <Button asChild>
                        <Link to="/">
                            <ArrowLeft className="mr-2 w-4 h-4" /> Volver al inicio
                        </Link>
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    const isGasocanArticle = post.slug === "te-compensa-desviarte-para-repostar-un-ejemplo-real-en-la-laguna";

    // Ghost supplies this demo as HTML. Keep the poster and native controls,
    // and let the browser request the video when the visitor plays it.
    const htmlWithDeferredVideo = post.html.replace(
        /<video\b[^>]*\bsrc=["'](?:https:\/\/www\.jadrdev\.com)?\/videos\/gasocan-demo\.mp4["'][^>]*>/gi,
        (tag) => tag
            .replace(/\s+autoplay(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=\s|>)/gi, "")
            .replace(/\s+preload(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=\s|>)/gi, "")
            .replace(/^<video/i, '<video preload="none"'),
    );

    // Ghost repeats the page title in the article and nests the actual sections below it.
    const postHtml = isGasocanArticle
        ? htmlWithDeferredVideo
            .replace(/^\s*(?:<hr\s*\/?>\s*)?<h2 id="%C2%BFte-compensa-desviarte-para-repostar-un-ejemplo-real-en-la-laguna">[^<]*<\/h2>/i, "")
            .replace(/<(\/?)h3(?=[\s>])/g, "<$1h2")
        : htmlWithDeferredVideo;

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <SEO
                title={post.meta_title || post.title}
                description={post.meta_description || post.custom_excerpt || post.excerpt || post.title}
                image={post.og_image || post.feature_image || undefined}
                url={`${SITE_URL}/blog/${post.slug}`}
                type="article"
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    headline: post.title,
                    description: post.custom_excerpt || post.excerpt,
                    image: post.feature_image || undefined,
                    datePublished: post.published_at,
                    dateModified: post.updated_at,
                    inLanguage: "es",
                    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
                    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "JadrDev", url: SITE_URL },
                    publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "JadrDev" },
                }}
            />
            <Navbar />

            <main className="flex-grow pt-24 pb-16">
                <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    {/* Header */}
                    <motion.div
                        initial={isGasocanArticle ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8"
                    >
                        <Button variant="ghost" asChild className="mb-6 pl-0 hover:bg-transparent hover:text-primary">
                            <Link to="/blog">
                                <ArrowLeft className="mr-2 w-4 h-4" /> Volver al blog
                            </Link>
                        </Button>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                            {post.primary_tag && (
                                <span className="flex items-center text-primary font-medium">
                                    <Tag className="w-4 h-4 mr-1" />
                                    {post.primary_tag.name}
                                </span>
                            )}
                            <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {formatDate(post.published_at)}
                            </span>
                            <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {post.reading_time} min de lectura
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-balance tracking-tight">
                            {post.title}
                        </h1>

                        {post.feature_image && (
                            <div className="rounded-xl overflow-hidden mb-10 shadow-lg">
                                <img
                                    src={post.feature_image}
                                    {...(isGasocanArticle ? { fetchpriority: "high" } : {})}
                                    alt={post.title}
                                    className="w-full h-auto object-cover max-h-[500px]"
                                />
                            </div>
                        )}
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={isGasocanArticle ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={`prose prose-lg prose-invert mx-auto
              ${isGasocanArticle ? "gasocan-article max-w-[68ch]" : "max-w-none"}
              prose-li:text-muted-foreground prose-figcaption:text-muted-foreground
              prose-headings:font-bold prose-headings:text-foreground
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-code:text-primary prose-code:bg-muted/50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-muted/50 prose-pre:border prose-pre:border-border
              prose-img:rounded-lg prose-img:shadow-md
              prose-blockquote:border-l-primary prose-blockquote:bg-muted/30 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r
              `}
                        dangerouslySetInnerHTML={{ __html: postHtml }}
                    />
                </article>
            </main>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default BlogPost;
