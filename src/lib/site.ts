import type { Metadata } from "next";

export const site = {
    url: "https://cxz-it.de",
    name: "CXZ-IT Solutions",
    owner: "Anthony Schley",
    street: "Lessingstr. 6a",
    postalCode: "66914",
    city: "Waldmohr",
    email: "kontakt@cxz-it.de",
    phone: "+49 173 9179752",
    phoneUri: "tel:+491739179752",
} as const;

export const publicPaths = ["/", "/leistungen", "/fernwartung", "/kontakt", "/news", "/impressum", "/datenschutz"] as const;

export function pageMetadata(path: typeof publicPaths[number], title: string, description: string): Metadata {
    const socialTitle = `${title} | ${site.name}`;
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title: socialTitle,
            description,
            url: path,
            siteName: site.name,
            type: "website",
            locale: "de_DE",
            images: [{ url: "/icon.png", width: 512, height: 512, alt: site.name }],
        },
        twitter: {
            card: "summary",
            title: socialTitle,
            description,
            images: ["/icon.png"],
        },
    };
}
