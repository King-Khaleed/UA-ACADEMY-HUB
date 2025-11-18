import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export function GallerySection() {
    // We'll use the existing placeholder images for the gallery
    const galleryImages = PlaceHolderImages.filter(img => img.id !== 'hero-image');

    return (
        <section id="gallery" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <Badge variant="outline" className="mb-4 border-primary text-primary">Gallery</Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Moments at UA Academy
                    </h2>
                    <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
                        A glimpse into the vibrant life at our school, from the classroom to the playground.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                width={400}
                                height={300}
                                className="w-full h-auto object-cover aspect-[4/3]"
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
