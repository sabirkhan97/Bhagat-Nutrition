
import { useEffect, useState } from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import instagramData from '../data/instagram.json';
import './InstagramSection.css';
declare global {
    interface Window {
        instgrm?: {
            Embeds: {
                process: () => void;
            };
        };
    }
}

export default function InstagramSection() {
    const { heading, subtitle, instagramUrl, posts } = instagramData;
    const [theme, setTheme] = useState<'light' | 'dark'>(() =>
        document.documentElement.dataset.theme === 'light'
            ? 'light'
            : 'dark'
    );

    useEffect(() => {
        const root = document.documentElement;

        const updateTheme = () => {
            setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
        };

        updateTheme();

        const observer = new MutationObserver(updateTheme);

        observer.observe(root, {
            attributes: true,
            attributeFilter: ['data-theme'],
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const root = document.documentElement;

        const updateTheme = () => {
            setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
        };

        updateTheme();

        const observer = new MutationObserver(updateTheme);

        observer.observe(root, {
            attributes: true,
            attributeFilter: ['data-theme'],
        });

        return () => observer.disconnect();
    }, []);
    useEffect(() => {
        const processEmbeds = () => {
            window.instgrm?.Embeds.process();
        };

        const scriptId = 'instagram-embed-script';

        let script = document.getElementById(
            scriptId
        ) as HTMLScriptElement | null;

        if (!script) {
            script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://www.instagram.com/embed.js';
            script.async = true;

            script.onload = processEmbeds;

            document.body.appendChild(script);
        } else if (window.instgrm) {
            processEmbeds();
        } else {
            script.addEventListener('load', processEmbeds, {
                once: true,
            });
        }

        return () => {
            script?.removeEventListener('load', processEmbeds);
        };
    }, []);

    return (
        <section
            className="instagram-section"
            id="instagram"
            data-theme={theme}
        >
            <div className="instagram-container">

                {/* HEADING */}

                <div className="instagram-heading">
                    <span className="instagram-eyebrow">
                        FOLLOW OUR JOURNEY
                    </span>
                    <div className="instagram-mobile-hint">
                        <span>SWIPE TO EXPLORE</span>
                        <span className="swipe-arrow">→</span>
                    </div>
                    <h2>{heading}</h2>

                    <p>{subtitle}</p>

                    <span className="instagram-heading-line" />
                </div>

                {/* INSTAGRAM VIDEOS */}

                <div className="instagram-grid">
                    {posts.map((post) => (
                        <article
                            className="instagram-card"
                            key={post.id}
                        >
                            <div className="instagram-embed-wrapper">

                                <blockquote
                                    className="instagram-media"
                                    data-instgrm-permalink={post.url}
                                    data-instgrm-version="14"
                                >
                                    <a
                                        href={post.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View this post on Instagram
                                    </a>
                                </blockquote>

                            </div>

                            <a
                                className="instagram-open-link"
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${post.title} on Instagram`}
                            >
                                <Instagram size={15} />
                                <span>{post.title}</span>
                                <ExternalLink size={13} />
                            </a>
                        </article>
                    ))}
                </div>

                {/* FOLLOW BUTTON */}

                <div className="instagram-follow-wrapper">
                    <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="instagram-follow-button"
                    >
                        <Instagram size={19} />
                        FOLLOW OUR INSTAGRAM PAGE
                        <ExternalLink size={15} />
                    </a>
                </div>

            </div>
        </section>
    );
}
