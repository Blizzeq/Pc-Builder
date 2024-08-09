import React from 'react';
import SpecCard from './SpecCard';
import {Processor, GraphicsCard, Motherboard, RAM, PowerSupply, SSD, HDD, Case} from "@/types";

export const listaProcesor = (tablicaTOPProcesor: Processor[], DaneCenaProcesor: number) => {
    const procesor = tablicaTOPProcesor.find((p: Processor) => p.Cena <= DaneCenaProcesor);
    if (!procesor) return null;

    const details = [
        `Manufacturer: ${procesor.Producent} ${procesor.Nazwa}`,
        `Socket: ${procesor.Socket}`,
        `Number of cores: ${procesor.IloscRdzeni}`,
        `Minimum clock speed: ${procesor.TaktowanieMin}`,
        `Maximum clock speed: ${procesor.TaktowanieMax}`,
        `Integrated graphics card: ${procesor.Integra === 1 ? "Yes" : "No"}`,
        `Unlocked multiplier: ${procesor.OdblokowanyMnoznik === 1 ? "Yes" : "No"}`,
        `Power consumption: ${procesor.PobórMocy}W`,
        `Price: ${procesor.Cena}PLN`
    ];

    return <SpecCard title="Processor" details={details}/>;
};

export const listaKartaGraficzna = (tablicaTOPKartaGraficzna: GraphicsCard[], DaneCenaKartaGraficzna: number) => {
    const karta = tablicaTOPKartaGraficzna.find((k: GraphicsCard) => k.Cena <= DaneCenaKartaGraficzna);
    if (!karta) return null;

    const details = [
        `Manufacturer: ${karta.Producent} ${karta.UkladGraficzny}`,
        `Number of CUDA cores: ${karta.RdzenieCUDA}`,
        `RayTracing support: ${karta.RayTracing == 1 ? "Yes" : "No"}`,
        `VRAM size: ${karta.Pamiec}GB`,
        `Memory type: ${karta.RodzajPamieci}`,
        `Clock speed: ${karta.Taktowanie}MHz`,
        `Power supply requirement: ${karta.MocZasilacza}W`,
        `Warranty period: ${karta.Gwarancja} months`,
        `Price: ${karta.Cena}PLN`
    ];

    return <SpecCard title="Graphics Card" details={details}/>;
};

export const listaPlytaGlowna = (tablicaTOPPlytaGlowna: Motherboard[], tablicaTOPProcesor: Processor[], DaneCenaPlytaGlowna: number, DaneCenaProcesor: number) => {
    const procesor = tablicaTOPProcesor.find((p: Processor) => p.Cena <= DaneCenaProcesor);
    if (!procesor) return null;

    const plyta = tablicaTOPPlytaGlowna.find((plyta: Motherboard) =>
        plyta.Gniazdo === procesor.Socket && plyta.Cena <= DaneCenaPlytaGlowna
    );
    if (!plyta) return null;


    const details = [
        `Manufacturer: ${plyta.Producent} ${plyta.Model}`,
        `Socket type: ${plyta.Gniazdo}`,
        `Memory type: ${plyta.TypPamieci}`,
        `Number of RAM slots: ${plyta.LiczbaWejscRam}`,
        `Number of SATA ports: ${plyta.ZlaczaSATA}`,
        `Form factor: ${plyta.Format}`,
        `Price: ${plyta.Cena}PLN`
    ];

    return <SpecCard title="Motherboard" details={details}/>;
};

export const listaPamiecRam = (tablicaTOPPamiecRam: RAM[], tablicaTOPPlytaGlowna: Motherboard[], DaneCenaPamiecRam: number, tablicaTOPProcesor: Processor[], DaneCenaPlytaGlowna: number, DaneCenaProcesor: number) => {
    const procesor = tablicaTOPProcesor.find((p: Processor) => p.Cena <= DaneCenaProcesor);
    if (!procesor) return null;

    const plyta = tablicaTOPPlytaGlowna.find((plyta: Motherboard) =>
        plyta.Gniazdo === procesor.Socket && plyta.Cena <= DaneCenaPlytaGlowna
    );
    if (!plyta) return null;

    const pamiec = tablicaTOPPamiecRam.find((pamiec: RAM) =>
        plyta.LiczbaWejscRam >= pamiec.LiczbaKosci && pamiec.Cena <= DaneCenaPamiecRam
    );
    if (!pamiec) return null;

    const details = [
        `Manufacturer: ${pamiec.Producent} ${pamiec.Model}`,
        `Clock speed: ${pamiec.Taktowanie}MHz`,
        `Latency: CL${pamiec.Opoznienie}`,
        `Number of RAM sticks: ${pamiec.LiczbaKosci}x${pamiec.IloscPamieci / pamiec.LiczbaKosci}GB`,
        `Price: ${pamiec.Cena}PLN`
    ];

    return <SpecCard title="RAM" details={details}/>;
};

export const listaZasilacze = (tablicaTOPZasilacz: PowerSupply[], tablicaTOPKartaGraficzna: GraphicsCard[],  DaneCenaZasilacz: number, DaneCenaKartaGraficzna: number) => {
    const karta = tablicaTOPKartaGraficzna.find((k: GraphicsCard) => k.Cena <= DaneCenaKartaGraficzna);
    if (!karta) return null;

    const zasilacz = tablicaTOPZasilacz.find((zasilacz: PowerSupply) =>
        zasilacz.Moc >= karta.MocZasilacza && zasilacz.Cena <= DaneCenaZasilacz
    );
    if (!zasilacz) return null;

    const details = [
        `Manufacturer: ${zasilacz.Producent} ${zasilacz.Nazwa}`,
        `Certification: ${zasilacz.Certyfikat}`,
        `Power: ${zasilacz.Moc}W`,
        `Standard: ${zasilacz.Standard}`,
        `Price: ${zasilacz.Cena}PLN`
    ];

    return <SpecCard title="Power Supply" details={details}/>;
};

export const listaDyskiSSD = (tablicaTOPDyskSSD: SSD[], DaneCenaDyskSSD: number) => {
    const dysk = tablicaTOPDyskSSD.find((dysk: SSD) => dysk.Cena <= DaneCenaDyskSSD);
    if (!dysk) return null;

    const details = [
        `Manufacturer: ${dysk.Producent} ${dysk.Nazwa}`,
        `Type: ${dysk.Typ}`,
        `Capacity: ${dysk.Pojemnosc}GB`,
        `Price: ${dysk.Cena}PLN`
    ];

    return <SpecCard title="SSD" details={details}/>;
};

export const listaDyskiHDD = (tablicaTOPDyskHDD: HDD[], DaneCenaDyskHDD: number) => {
    const dysk = tablicaTOPDyskHDD.find((dysk: HDD) => dysk.Cena <= DaneCenaDyskHDD);
    if (!dysk) return null;

    const details = [
        `Manufacturer: ${dysk.Producent} ${dysk.Nazwa}`,
        `Type: ${dysk.Typ}`,
        `Capacity: ${dysk.Pojemnosc}TB`,
        `Price: ${dysk.Cena}PLN`
    ];

    return <SpecCard title="HDD" details={details}/>;
};

export const listaObudowa = (tablicaTOPObudowa: Case[], tablicaTOPPlytaGlowna: Motherboard[], DaneCenaObudowa: number, tablicaTOPProcesor:Processor[], DaneCenaProcesor: number, DaneCenaPlytaGlowna: number ) => {
    const procesor = tablicaTOPProcesor.find((p: Processor) => p.Cena <= DaneCenaProcesor);
    if (!procesor) return null;

    const plyta = tablicaTOPPlytaGlowna.find((plyta: Motherboard) =>
        plyta.Gniazdo === procesor.Socket && plyta.Cena <= DaneCenaPlytaGlowna
    );
    if (!plyta) return null;
    const obudowa = tablicaTOPObudowa.find((obudowa: Case) =>
        obudowa.Standard === plyta.Format && obudowa.Cena <= DaneCenaObudowa
    );
    if (!obudowa) return null;

    const details = [
        `Manufacturer: ${obudowa.Producent} ${obudowa.Nazwa}`,
        `Standard: ${obudowa.Standard}`,
        `Number of fans: ${obudowa.Wentylatory}`,
        `Case lighting: ${obudowa.Podswietlenie ? "Yes" : "No"}`,
        `Maximum number of fans: ${obudowa.MAXWentylatory}`,
        `Glass side panel: ${obudowa.Szklo === 1 ? "Yes" : "No"}`,
        `Price: ${obudowa.Cena} PLN`
    ];
    return <SpecCard title="Case" details={details}/>;
};