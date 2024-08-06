// Typ dla procesora
export type Processor = {
    idProcesor: number;
    Producent: string;
    Nazwa: string;
    Socket: string;
    IloscRdzeni: number;
    TaktowanieMin: number;
    TaktowanieMax: number;
    Integra: number;
    OdblokowanyMnoznik: number;
    PobórMocy: number;
    Cena: number;
};

// Typ dla karty graficznej
export type GraphicsCard = {
    idKartyGraficzne: number;
    Producent: string;
    UkladGraficzny: string;
    RayTracing: number;
    Pamiec: number;
    RodzajPamieci: string;
    Taktowanie: number;
    RdzenieCUDA: number;
    MocZasilacza: number;
    Gwarancja: number;
    Cena: number;
};

// Typ dla płyty głównej
export type Motherboard = {
    idPlytyGlowne: number;
    Producent: string;
    Model: string;
    Gniazdo: string;
    TypPamieci: string;
    LiczbaWejscRam: number;
    ZlaczaSATA: number;
    Format: string;
    Cena: number;
    Wielkosc: number;
};

// Typ dla pamięci RAM
export type RAM = {
    idpamiecram: number;
    Producent: string;
    Model: string;
    Taktowanie: number;
    Opoznienie: number;
    LiczbaKosci: number;
    Cena: number;
    IloscPamieci: number;
};

// Typ dla zasilacza
export type PowerSupply = {
    idzasilacze: number;
    Producent: string;
    Nazwa: string;
    Certyfikat: string;
    Moc: number;
    Standard: string;
    Sprawnosc: number;
    Cena: number;
};

// Typ dla dysku SSD
export type SSD = {
    iddyskissd: number;
    Producent: string;
    Nazwa: string;
    Typ: string;
    Pojemnosc: number;
    Cena: number;
    Wydajnosc: number;
};

// Typ dla dysku HDD
export type HDD = {
    iddyski: number;
    Producent: string;
    Nazwa: string;
    Typ: string;
    Pojemnosc: number;
    Cena: number;
    Predkosc: number;
};

// Typ dla obudowy
export type Case = {
    idobudowy: number;
    Producent: string;
    Nazwa: string;
    Standard: string;
    Cena: number;
    Wentylatory: number;
    Podswietlenie: number;
    MAXWentylatory: number;
    Szklo: number;
    Wielkosc: number;
};