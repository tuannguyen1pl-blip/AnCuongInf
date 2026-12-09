export interface NavigationItem {
    id: string;
    label: string;
    path: string;
}

export interface HeaderLogoData {
    src: string;
    alt: string;
    path: string;
}

export interface HeaderData {
    logo: HeaderLogoData;
    navigation: NavigationItem[];
    contact: NavigationItem;
}