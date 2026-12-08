export const HeroSection = () => {
    return (
        <section
            id="hero"
            className="relative z-10 flex min-h-screen items-center px-6 pt-20"
        >
            <div className="container mx-auto max-w-5xl text-left">
               
                <h1 className="max-w-4xl text-5xl font-bold leading-tight text-foreground md:text-7xl">
                    Thoughtful digital experiences, built with purpose.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
                    A collection of work, ideas, and things I have built for the web.
                </p>

                <div className="mt-8 opacity-0 animate-fade-in-delay-4">
                    <a href="#projects" className="cosmic-button">
                        view my work
                    </a>
                </div>
            </div>
        </section>
    );
}