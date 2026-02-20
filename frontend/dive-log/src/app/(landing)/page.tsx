import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Waves, BookOpen, BarChart3, Users, ArrowRight } from "lucide-react"

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <nav className="border-b border-border">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Waves className="h-8 w-8 text-primary" />
                            <span className="text-2xl font-semibold">DiveLog</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href="/login">
                                <Button variant="ghost">Log In</Button>
                            </Link>
                            <Link href="/signup">
                                <Button>Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-24 md:py-32">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
                        Your digital scuba diving logbook
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto">
                        Track every dive, monitor your nitrogen levels, and build a rich history of your underwater adventures — all in one place.
                    </p>
                    <div className="flex items-center justify-center gap-4 pt-4">
                        <Link href="/signup">
                            <Button size="lg" className="h-12 px-8 text-base">
                                Start Logging Free
                            </Button>
                        </Link>
                        <Link href="#features">
                            <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="border-y border-border bg-muted/30">
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        <div className="text-center space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">∞ Dives</div>
                            <div className="text-muted-foreground">Log unlimited dives</div>
                        </div>
                        <div className="text-center space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">Real-time</div>
                            <div className="text-muted-foreground">Nitrogen tracking</div>
                        </div>
                        <div className="text-center space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">All Depths</div>
                            <div className="text-muted-foreground">Recreational & technical</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="container mx-auto px-6 py-24 md:py-32">
                <div className="max-w-2xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything a diver needs</h2>
                    <p className="text-lg text-muted-foreground">
                        A complete dive logging system built for recreational and technical divers
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <div className="space-y-4 p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">Detailed Dive Logs</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Record depth, duration, water temperature, visibility, air consumption, dive buddies, and more for every dive.
                        </p>
                    </div>

                    <div className="space-y-4 p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Waves className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">Nitrogen Tracking</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Built-in decompression status monitoring with pressure group tracking and repeat dive limits at common depths.
                        </p>
                    </div>

                    <div className="space-y-4 p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <BarChart3 className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">Dive Statistics</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Visualize your diving history with depth charts, track your total bottom time, and see your progress over time.
                        </p>
                    </div>

                    <div className="space-y-4 p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Users className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">Dive Buddy Tracking</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Keep a record of your dive buddies across every logged dive. Never forget who you were underwater with.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 py-24 md:py-32">
                <div className="max-w-3xl mx-auto text-center space-y-8 p-12 rounded-2xl border border-border bg-card">
                    <h2 className="text-3xl md:text-5xl font-bold">Ready to log your next dive?</h2>
                    <p className="text-xl text-muted-foreground">
                        Join divers who trust DiveLog to keep their underwater story
                    </p>
                    <Link href="/signup">
                        <Button size="lg" className="h-12 px-8 text-base">
                            Get Started Free
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border bg-muted/30">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Waves className="h-5 w-5 text-primary" />
                            <span className="font-semibold">DiveLog</span>
                        </div>
                        <p className="text-sm text-muted-foreground">© 2025 DiveLog. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
