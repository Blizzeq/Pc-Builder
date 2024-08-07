import React, { useEffect, useState, useRef } from 'react';
import { cases } from '@/data/cases';
import { processors } from '@/data/processors';
import { powerSupplies } from '@/data/powerSupplies';
import { motherboards } from '@/data/motherboards';
import { ram } from '@/data/ram';
import { graphicsCards } from '@/data/graphicsCards';
import { ssds } from '@/data/ssds';
import { hdds } from '@/data/hdds';
import { Case, GraphicsCard, HDD, Motherboard, PowerSupply, Processor, RAM, SSD } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { motion } from 'framer-motion';
import Image from "next/image";
import Start from '../public/Configuration.webp';
import Customize from '../public/Customize.webp';
import Easy from '../public/EasyToUse.webp';
import Advanced from '../public/AdvancedCustomization.webp';
import Performance from '../public/Performance.webp';
import Prices from '../public/Prices.webp';
import { findMax, findMin } from "@/utils/findMinMax";
import { fadeIn, slideIn } from "@/lib/animations";
import {
    arrayDyskiHDD,
    arrayDyskiSSD,
    arrayKartyGraficzne, arrayObudowy,
    arrayPamieciRam,
    arrayPlytyGlowne,
    arrayProcesory,
    arrayZasilacze
} from "@/utils/arrays";
import {
    listaDyskiHDD,
    listaDyskiSSD,
    listaKartaGraficzna, listaObudowa,
    listaPamiecRam,
    listaPlytaGlowna,
    listaProcesor,
    listaZasilacze
} from "@/components/SpecLists";

const Obliczenia = () => {

    const buttonRef = useRef<HTMLButtonElement>(null);

    const zapiszDanedoTablicy = () => {
        try {
            cases.forEach(item => arrayObudowy.push(item));
            processors.forEach(item => arrayProcesory.push(item));
            powerSupplies.forEach(item => arrayZasilacze.push(item));
            motherboards.forEach(item => arrayPlytyGlowne.push(item));
            ram.forEach(item => arrayPamieciRam.push(item));
            graphicsCards.forEach(item => arrayKartyGraficzne.push(item));
            ssds.forEach(item => arrayDyskiSSD.push(item));
            hdds.forEach(item => arrayDyskiHDD.push(item));

            WyszukajMAXMINWartosc();
        } catch (error) {
            console.error(error);
        }
    };


    const WyszukajMAXMINWartosc = () => {

        // PROCESORY
        setMAXiloscRdzeniProcesor(findMax(arrayProcesory, 'IloscRdzeni'));
        setMAXIntegraProcesor(findMax(arrayProcesory, 'Integra'));
        setMAXPodkrecanieProcesor(findMax(arrayProcesory, 'OdblokowanyMnoznik'));
        setMINOszczednoscProcesor(findMin(arrayProcesory, 'PobórMocy'));
        setMINCenaProcesor(findMin(arrayProcesory, 'Cena'));
        setMAXCenaProcesor(findMax(arrayProcesory, 'Cena'));

        // KARTY GRAFICZNE
        setMAXiloscRdzeniKartaGraficzna(findMax(arrayKartyGraficzne, 'RdzenieCUDA'));
        setMAXRayTracingKartaGraficzna(findMax(arrayKartyGraficzne, 'RayTracing'));
        setMAXPamiecVRAMKartaGraficzna(findMax(arrayKartyGraficzne, 'Pamiec'));
        setMINOszczednoscKartaGraficzna(findMin(arrayKartyGraficzne, 'MocZasilacza'));
        setMINCenaKartaGraficzna(findMin(arrayKartyGraficzne, 'Cena'));
        setMAXCenaKartaGraficzna(findMax(arrayKartyGraficzne, 'Cena'));

        // PŁYTA GŁÓWNA
        setMAXIloscGniazdRamPlytaGlowna(findMax(arrayPlytyGlowne, 'LiczbaWejscRam'));
        setMAXIloscZlaczSataPlytaGlowna(findMax(arrayPlytyGlowne, 'ZlaczaSATA'));
        setMINCenaPlytaGlowna(findMin(arrayPlytyGlowne, 'Cena'));
        setMAXCenaPlytaGlowna(findMax(arrayPlytyGlowne, 'Cena'));

        // PAMIEC RAM
        setMAXIloscPamieciRam(findMax(arrayPamieciRam, 'IloscPamieci'));
        setMAXTaktowaniePamiecRam(findMax(arrayPamieciRam, 'Taktowanie'));
        setMINCenaPamiecRam(findMin(arrayPamieciRam, 'Cena'));
        setMAXCenaPamiecRam(findMax(arrayPamieciRam, 'Cena'));
        setMINOpoznieniePamiecRam(findMin(arrayPamieciRam, 'Opoznienie'));

        // ZASILACZ
        setMaxSprawnoscZasilacz(findMax(arrayZasilacze, 'Sprawnosc'));
        setMINCenaZasilacz(findMin(arrayZasilacze, 'Cena'));
        setMAXCenaZasilacz(findMax(arrayZasilacze, 'Cena'));
        setMaxMocZasilacz(findMax(arrayZasilacze, 'Moc'));

        // DYSK SSD
        setMAXPojemnoscDyskSSD(findMax(arrayDyskiSSD, 'Pojemnosc'));
        setMAXWydajnoscDyskSSD(findMax(arrayDyskiSSD, 'Wydajnosc'));
        setMINCenaDyskSSD(findMin(arrayDyskiSSD, 'Cena'));
        setMAXCenaDyskSSD(findMax(arrayDyskiSSD, 'Cena'));

        // DYSK HDD
        setMAXPojemnoscDyskHDD(findMax(arrayDyskiHDD, 'Pojemnosc'));
        setMAXWydajnoscDyskHDD(findMax(arrayDyskiHDD, 'Predkosc'));
        setMINCenaDyskHDD(findMin(arrayDyskiHDD, 'Cena'));
        setMAXCenaDyskHDD(findMax(arrayDyskiHDD, 'Cena'));

        // OBUDOWY
        setMAXWentylatoryObudowa(findMax(arrayObudowy, 'Wentylatory'));
        setMAXPodswietlenieObudowa(findMax(arrayObudowy, 'Podswietlenie'));
        setMAXMAXWentylatoryObudowa(findMax(arrayObudowy, 'MAXWentylatory'));
        setMAXSzkloObudowa(findMax(arrayObudowy, 'Szklo'));
        setMAXWielkoscObudowa(findMax(arrayObudowy, 'Wielkosc'));
        setMINCenaObudowa(findMin(arrayObudowy, 'Cena'));
        setMAXCenaObudowa(findMax(arrayObudowy, 'Cena'));
    }


    useEffect(() => {
        document.body.style.backgroundColor = '#ffffff';
    }, []);

    const [licznikWalidacja1, setLicznikWalidacja1] = useState(0);
    const [licznikWalidacja2, setLicznikWalidacja2] = useState(0);
    const [licznikWalidacja3, setLicznikWalidacja3] = useState(0);
    const [licznikWalidacja4, setLicznikWalidacja4] = useState(0);
    const [licznikWalidacja5, setLicznikWalidacja5] = useState(0);
    const [licznikWalidacja6, setLicznikWalidacja6] = useState(0);
    const [licznikWalidacja7, setLicznikWalidacja7] = useState(0);
    const [licznikWalidacja8, setLicznikWalidacja8] = useState(0);
    const [ileWynikow, setIleWynikow] = useState(0);
    const [czyWyszukano, setCzyWyszukano] = useState(false);


    //PROCESOR
    const [DaneIloscRdzeniProcesor, setDaneIloscRdzeniProcesor] = useState(50);
    const [DaneIntegraProcesor, setDaneIntegraProcesor] = useState(50);
    const [DanePodkrecanieProcesor, setDanePodkrecanieProcesor] = useState(50);
    const [DaneOszczednoscProcesor, setDaneOszczednoscProcesor] = useState(50);
    const [DaneCenaProcesor, setDaneCenaProcesor] = useState(2019);

    const [MAXiloscRdzeniProcesor, setMAXiloscRdzeniProcesor] = useState(0);
    const [MAXIntegraProcesor, setMAXIntegraProcesor] = useState(0);
    const [MAXPodkrecanieProcesor, setMAXPodkrecanieProcesor] = useState(0);
    const [MINOszczednoscProcesor, setMINOszczednoscProcesor] = useState(0);
    const [MINCenaProcesor, setMINCenaProcesor] = useState(0);
    const [MAXCenaProcesor, setMAXCenaProcesor] = useState(0);
    useEffect(() => {
        if (MINCenaProcesor !== 0 && MAXCenaProcesor !== 0) {
            const middleCenaProcesor = (MINCenaProcesor + MAXCenaProcesor) / 2;
            setDaneCenaProcesor(middleCenaProcesor);
        }
    }, [MINCenaProcesor, MAXCenaProcesor]);
    const [tablicaTOPProcesor, setTablicaTopProcesor] = useState<ProcessorWithWynik[]>([]);

    const sumaSuwakProcesor = [DaneIloscRdzeniProcesor, DaneIntegraProcesor, DanePodkrecanieProcesor, DaneOszczednoscProcesor].reduce((a, b) => a + b, 0);

    interface ProcessorWithWynik extends Processor {
        Wynik: number;
    }

    const arrayIloscRdzeniProcesorRatio: number[] = [];
    const arrayIntegraProcesorRatio: number[] = [];
    const arrayPodkrecanieProcesorRatio: number[] = [];
    const arrayOszczednoscProcesorRatio: number[] = [];


    const metodaSAWProcesor = () => {
        arrayProcesory.forEach(procesor => {
            arrayIloscRdzeniProcesorRatio.push((procesor.IloscRdzeni / MAXiloscRdzeniProcesor) * (DaneIloscRdzeniProcesor / sumaSuwakProcesor));
            arrayIntegraProcesorRatio.push((procesor.Integra / MAXIntegraProcesor) * (DaneIntegraProcesor / sumaSuwakProcesor));
            arrayPodkrecanieProcesorRatio.push((procesor.OdblokowanyMnoznik / MAXPodkrecanieProcesor) * (DanePodkrecanieProcesor / sumaSuwakProcesor));
            arrayOszczednoscProcesorRatio.push((MINOszczednoscProcesor / procesor.PobórMocy) * (DaneOszczednoscProcesor / sumaSuwakProcesor));
        });

        const arrayWynikiSAWProcesor: ProcessorWithWynik[] = arrayProcesory.map((procesor, i) => ({
            Wynik: arrayIloscRdzeniProcesorRatio[i] + arrayIntegraProcesorRatio[i] + arrayPodkrecanieProcesorRatio[i] + arrayOszczednoscProcesorRatio[i],
            ...procesor
        }));

        arrayWynikiSAWProcesor.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTopProcesor(arrayWynikiSAWProcesor);
    };


    // KARTA GRAFICZNA
    const [DaneIloscRdzeniKartaGraficzna, setDaneIloscRdzeniKartaGraficzna] = useState(50);
    const [DaneRayTracingKartaGraficzna, setDaneRayTracingKartaGraficzna] = useState(50);
    const [DanePamiecVRAMKartaGraficzna, setDanePamiecVRAMKartaGraficzna] = useState(50);
    const [DaneOszczednoscKartaGraficzna, setDaneOszczednoscKartaGraficzna] = useState(50);
    const [DaneCenaKartaGraficzna, setDaneCenaKartaGraficzna] = useState(0);

    const [MAXiloscRdzeniKartaGraficzna, setMAXiloscRdzeniKartaGraficzna] = useState(0);
    const [MAXRayTracingKartaGraficzna, setMAXRayTracingKartaGraficzna] = useState(0);
    const [MAXPamiecVRAMKartaGraficzna, setMAXPamiecVRAMKartaGraficzna] = useState(0);
    const [MINOszczednoscKartaGraficzna, setMINOszczednoscKartaGraficzna] = useState(0);
    const [MINCenaKartaGraficzna, setMINCenaKartaGraficzna] = useState(0);
    const [MAXCenaKartaGraficzna, setMAXCenaKartaGraficzna] = useState(0);

    useEffect(() => {
        if (MINCenaKartaGraficzna !== 0 && MAXCenaKartaGraficzna !== 0) {
            const middleCenaKartaGraficzna = (MINCenaKartaGraficzna + MAXCenaKartaGraficzna) / 2;
            setDaneCenaKartaGraficzna(middleCenaKartaGraficzna);
        }
    }, [MINCenaKartaGraficzna, MAXCenaKartaGraficzna]);

    const [tablicaTOPKartaGraficzna, setTablicaTOPKartaGraficzna] = useState<GraphicsCardWithWynik[]>([]);

    const sumaSuwakKartaGraficzna = [DaneIloscRdzeniKartaGraficzna, DaneRayTracingKartaGraficzna, DanePamiecVRAMKartaGraficzna, DaneOszczednoscKartaGraficzna].reduce((a, b) => a + b, 0);

    interface GraphicsCardWithWynik extends GraphicsCard {
        Wynik: number;
    }

    const arrayIloscRdzeniKartaGraficznaRatio: number[] = [];
    const arrayRayTracingKartaGraficznaRatio: number[] = [];
    const arrayPamiecVRAMKartaGraficznaRatio: number[] = [];
    const arrayOszczednoscKartaGraficznaRatio: number[] = [];

    const arrayWynikiSAWKartaGraficzna: GraphicsCardWithWynik[] = [];

    const metodaSAWKartaGraficzna = () => {
        arrayIloscRdzeniKartaGraficznaRatio.length = 0;
        arrayRayTracingKartaGraficznaRatio.length = 0;
        arrayPamiecVRAMKartaGraficznaRatio.length = 0;
        arrayOszczednoscKartaGraficznaRatio.length = 0;
        arrayWynikiSAWKartaGraficzna.length = 0;

        arrayKartyGraficzne.forEach(karta => {
            arrayIloscRdzeniKartaGraficznaRatio.push((karta.RdzenieCUDA / MAXiloscRdzeniKartaGraficzna) * (DaneIloscRdzeniKartaGraficzna / sumaSuwakKartaGraficzna));
            arrayRayTracingKartaGraficznaRatio.push((karta.RayTracing / MAXRayTracingKartaGraficzna) * (DaneRayTracingKartaGraficzna / sumaSuwakKartaGraficzna));
            arrayPamiecVRAMKartaGraficznaRatio.push((karta.Pamiec / MAXPamiecVRAMKartaGraficzna) * (DanePamiecVRAMKartaGraficzna / sumaSuwakKartaGraficzna));
            arrayOszczednoscKartaGraficznaRatio.push((MINOszczednoscKartaGraficzna / karta.MocZasilacza) * (DaneOszczednoscKartaGraficzna / sumaSuwakKartaGraficzna));
        });

        arrayKartyGraficzne.forEach((karta, i) => {
            arrayWynikiSAWKartaGraficzna.push({
                Wynik: arrayIloscRdzeniKartaGraficznaRatio[i] + arrayRayTracingKartaGraficznaRatio[i] + arrayPamiecVRAMKartaGraficznaRatio[i] + arrayOszczednoscKartaGraficznaRatio[i],
                ...karta
            });
        });

        arrayWynikiSAWKartaGraficzna.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPKartaGraficzna(arrayWynikiSAWKartaGraficzna);
    };

    //PLYTAGŁÓWNA
    const [DaneIloscGniazdRamPlytaGlowna, setDaneIloscGniazdRamPlytaGlowna] = useState(50);
    const [DaneIloscZlaczSataPlytaGlowna, setDaneIloscZlaczSataPlytaGlowna] = useState(50);
    const [DaneCenaPlytaGlowna, setDaneCenaPlytaGlowna] = useState(0);

    const [MAXIloscGniazdRamPlytaGlowna, setMAXIloscGniazdRamPlytaGlowna] = useState(0);
    const [MAXIloscZlaczSataPlytaGlowna, setMAXIloscZlaczSataPlytaGlowna] = useState(0);
    const [MINCenaPlytaGlowna, setMINCenaPlytaGlowna] = useState(0);
    const [MAXCenaPlytaGlowna, setMAXCenaPlytaGlowna] = useState(0);

    useEffect(() => {
        if (MINCenaPlytaGlowna !== 0 && MAXCenaPlytaGlowna !== 0) {
            const middleCenaPlytaGlowna = (MINCenaPlytaGlowna + MAXCenaPlytaGlowna) / 2;
            setDaneCenaPlytaGlowna(middleCenaPlytaGlowna);
        }
    }, [MINCenaPlytaGlowna, MAXCenaPlytaGlowna]);

    const [tablicaTOPPlytaGlowna, setTablicaTOPPlytaGlowna] = useState<MotherboardWithWynik[]>([]);

    interface MotherboardWithWynik extends Motherboard {
        Wynik: number;
    }

    const sumaSuwakPlytaGlowna = DaneIloscGniazdRamPlytaGlowna + DaneIloscZlaczSataPlytaGlowna;

    const arrayIloscGniazdRamPlytaGlowna: number[] = [];
    const arrayIloscZlaczSataPlytaGlowna: number[] = [];

    const metodaSAWPlytaGlowna = () => {
        arrayPlytyGlowne.forEach(plyta => {
            arrayIloscGniazdRamPlytaGlowna.push((plyta.LiczbaWejscRam / MAXIloscGniazdRamPlytaGlowna) * (DaneIloscGniazdRamPlytaGlowna / sumaSuwakPlytaGlowna));
            arrayIloscZlaczSataPlytaGlowna.push((plyta.ZlaczaSATA / MAXIloscZlaczSataPlytaGlowna) * (DaneIloscZlaczSataPlytaGlowna / sumaSuwakPlytaGlowna));
        });

        const arrayWynikiSAWPlytaGlowna: MotherboardWithWynik[] = arrayPlytyGlowne.map((plyta, i) => ({
            Wynik: arrayIloscGniazdRamPlytaGlowna[i] + arrayIloscZlaczSataPlytaGlowna[i],
            ...plyta
        }));

        arrayWynikiSAWPlytaGlowna.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPPlytaGlowna(arrayWynikiSAWPlytaGlowna);
    };


    //TABSYFONT
    const [verticalActive, setVerticalActive] = useState<string>('tab0');

    const handleVerticalClicks = (value: string, licznikSetter?: React.Dispatch<React.SetStateAction<number>>) => {
        if (value === verticalActive) return;
        setVerticalActive(value);
        if (licznikSetter) licznikSetter(prev => prev + 1);
        zapiszDanedoTablicy();
    };

    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const handleVerticalClick = (currentTabIndex: number, licznikSetter?: React.Dispatch<React.SetStateAction<number>>) => {
        const nextTabIndex = currentTabIndex + 1;
        const nextTab = `tab${nextTabIndex}`;
        handleVerticalClicks(nextTab, licznikSetter);

        setTimeout(() => {
            tabRefs.current[nextTabIndex]?.focus();
        }, 100); // Dodanie timeouta, aby zapewnić przełączenie tabów przed ustawieniem focusu
    };

    const handleVerticalClick2 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja1);
    const handleVerticalClick3 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja2);
    const handleVerticalClick4 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja3);
    const handleVerticalClick5 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja4);
    const handleVerticalClick6 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja5);
    const handleVerticalClick7 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja6);
    const handleVerticalClick8 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja7);
    const handleVerticalClick9 = (value: string) => handleVerticalClicks(value, setLicznikWalidacja8);


    //PAMIECRAM
    const [DaneIloscPamieciRam, setDaneIloscPamieciRam] = useState(50);
    const [DaneOpoznieniePamiecRam, setDaneOpoznieniePamiecRam] = useState(50);
    const [DaneTaktowaniePamiecRam, setDaneTaktowaniePamiecRam] = useState(50);
    const [DaneCenaPamiecRam, setDaneCenaPamiecRam] = useState(0);

    const [MAXIloscPamieciRam, setMAXIloscPamieciRam] = useState(0);
    const [MINOpoznieniePamiecRam, setMINOpoznieniePamiecRam] = useState(0);
    const [MAXTaktowaniePamiecRam, setMAXTaktowaniePamiecRam] = useState(0);
    const [MINCenaPamiecRam, setMINCenaPamiecRam] = useState(0);
    const [MAXCenaPamiecRam, setMAXCenaPamiecRam] = useState(0);

    useEffect(() => {
        if (MINCenaPamiecRam !== 0 && MAXCenaPamiecRam !== 0) {
            const middleCenaPamiecRam = (MINCenaPamiecRam + MAXCenaPamiecRam) / 2;
            setDaneCenaPamiecRam(middleCenaPamiecRam);
        }
    }, [MINCenaPamiecRam, MAXCenaPamiecRam]);

    const [tablicaTOPPamiecRam, setTablicaTOPPamiecRam] = useState<RAMWithWynik[]>([]);

    interface RAMWithWynik extends RAM {
        Wynik: number;
    }

    const sumaSuwakPamiecRam = [DaneIloscPamieciRam, DaneOpoznieniePamiecRam, DaneTaktowaniePamiecRam].reduce((a, b) => a + b, 0);

    const arrayIloscPamieciRam: number[] = [];
    const arrayOpoznieniePamiecRam: number[] = [];
    const arrayTaktowaniePamiecRam: number[] = [];

    const metodaSAWPamiecRAM = () => {

        arrayPamieciRam.forEach(pamiec => {
            arrayIloscPamieciRam.push((parseInt(pamiec.IloscPamieci.toString()) / MAXIloscPamieciRam) * (DaneIloscPamieciRam / sumaSuwakPamiecRam));
            arrayOpoznieniePamiecRam.push((MINOpoznieniePamiecRam / parseInt(pamiec.Opoznienie.toString())) * (DaneOpoznieniePamiecRam / sumaSuwakPamiecRam));
            arrayTaktowaniePamiecRam.push((parseInt(pamiec.Taktowanie.toString()) / MAXTaktowaniePamiecRam) * (DaneTaktowaniePamiecRam / sumaSuwakPamiecRam));
        });

        const arrayWynikiSAWPamiecRam: RAMWithWynik[] = arrayPamieciRam.map((pamiec, i) => ({
            Wynik: arrayIloscPamieciRam[i] + arrayOpoznieniePamiecRam[i] + arrayTaktowaniePamiecRam[i],
            ...pamiec
        }));

        arrayWynikiSAWPamiecRam.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPPamiecRam(arrayWynikiSAWPamiecRam);
    };

    //ZASILACZ
    const [DaneSprawnoscZasilacz, setDaneSprawnoscZasilacz] = useState(50);
    const [DaneMocZasilacz, setDaneMocZasilacz] = useState(50);
    const [DaneCenaZasilacz, setDaneCenaZasilacz] = useState(574);

    const [MaxSprawnoscZasilacz, setMaxSprawnoscZasilacz] = useState(0);
    const [MaxMocZasilacz, setMaxMocZasilacz] = useState(0);
    const [MINCenaZasilacz, setMINCenaZasilacz] = useState(0);
    const [MAXCenaZasilacz, setMAXCenaZasilacz] = useState(0);

    useEffect(() => {
        if (MINCenaZasilacz !== 0 && MAXCenaZasilacz !== 0) {
            const middleCenaZasilacz = (MINCenaZasilacz + MAXCenaZasilacz) / 2;
            setDaneCenaZasilacz(middleCenaZasilacz);
        }
    }, [MINCenaZasilacz, MAXCenaZasilacz]);

    const [tablicaTOPZasilacz, setTablicaTOPZasilacz] = useState<PowerSupplyWithWynik[]>([]);

    interface PowerSupplyWithWynik extends PowerSupply {
        Wynik: number;
    }

    const sumaSuwakZasilacz = DaneSprawnoscZasilacz + DaneMocZasilacz;

    const arraySprawnoscZasilacz: number[] = [];
    const arrayMocZasilacz: number[] = [];

    const metodaSAWZasilacz = () => {

        arrayZasilacze.forEach(zasilacz => {
            arraySprawnoscZasilacz.push((zasilacz.Sprawnosc / MaxSprawnoscZasilacz) * (DaneSprawnoscZasilacz / sumaSuwakZasilacz));
            arrayMocZasilacz.push((zasilacz.Moc / MaxMocZasilacz) * (DaneMocZasilacz / sumaSuwakZasilacz));
        });

        const arrayWynikiZasilacz: PowerSupplyWithWynik[] = arrayZasilacze.map((zasilacz, i) => ({
            Wynik: arraySprawnoscZasilacz[i] + arrayMocZasilacz[i],
            ...zasilacz
        }));

        arrayWynikiZasilacz.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPZasilacz(arrayWynikiZasilacz);
    };

    //DYSKSSD
    const [DanePojemnoscDyskSSD, setDanePojemnoscDyskSSD] = useState(50);
    const [DaneWydajnoscDyskSSD, setDaneWydajnoscDyskSSD] = useState(50);
    const [DaneCenaDyskSSD, setDaneCenaDyskSSD] = useState(596);

    const [MAXPojemnoscDyskSSD, setMAXPojemnoscDyskSSD] = useState(0);
    const [MAXWydajnoscDyskSSD, setMAXWydajnoscDyskSSD] = useState(0);
    const [MINCenaDyskSSD, setMINCenaDyskSSD] = useState(0);
    const [MAXCenaDyskSSD, setMAXCenaDyskSSD] = useState(0);

    useEffect(() => {
        if (MINCenaDyskSSD !== 0 && MAXCenaDyskSSD !== 0) {
            const middleCenaDyskSSD = (MINCenaDyskSSD + MAXCenaDyskSSD) / 2;
            setDaneCenaDyskSSD(middleCenaDyskSSD);
        }
    }, [MINCenaDyskSSD, MAXCenaDyskSSD]);

    const [tablicaTOPDyskSSD, setTablicaTOPDyskSSD] = useState<SSDWithWynik[]>([]);

    interface SSDWithWynik extends SSD {
        Wynik: number;
    }

    const sumaSuwakDyskSSD = DanePojemnoscDyskSSD + DaneWydajnoscDyskSSD;

    const arrayPojemnoscDyskSSD: number[] = [];
    const arrayWydajnoscDyskSSD: number[] = [];

    const metodaSAWDyskSSD = () => {
        arrayDyskiSSD.forEach(dysk => {
            arrayPojemnoscDyskSSD.push((dysk.Pojemnosc / MAXPojemnoscDyskSSD) * (DanePojemnoscDyskSSD / sumaSuwakDyskSSD));
            arrayWydajnoscDyskSSD.push((dysk.Wydajnosc / MAXWydajnoscDyskSSD) * (DaneWydajnoscDyskSSD / sumaSuwakDyskSSD));
        });

        const arrayWynikiDyskSSD: SSDWithWynik[] = arrayDyskiSSD.map((dysk, i) => ({
            Wynik: arrayPojemnoscDyskSSD[i] + arrayWydajnoscDyskSSD[i],
            ...dysk
        }));

        arrayWynikiDyskSSD.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPDyskSSD(arrayWynikiDyskSSD);
    };

    //DYSKHDD
    const [DanePojemnoscDyskHDD, setDanePojemnoscDyskHDD] = useState(50);
    const [DaneWydajnoscDyskHDD, setDaneWydajnoscDyskHDD] = useState(50);
    const [DaneCenaDyskHDD, setDaneCenaDyskHDD] = useState(687);

    const [MAXPojemnoscDyskHDD, setMAXPojemnoscDyskHDD] = useState(0);
    const [MAXWydajnoscDyskHDD, setMAXWydajnoscDyskHDD] = useState(0);
    const [MINCenaDyskHDD, setMINCenaDyskHDD] = useState(0);
    const [MAXCenaDyskHDD, setMAXCenaDyskHDD] = useState(0);

    useEffect(() => {
        if (MINCenaDyskHDD !== 0 && MAXCenaDyskHDD !== 0) {
            const middleCenaDyskHDD = (MINCenaDyskHDD + MAXCenaDyskHDD) / 2;
            setDaneCenaDyskHDD(middleCenaDyskHDD);
        }
    }, [MINCenaDyskHDD, MAXCenaDyskHDD]);

    const [tablicaTOPDyskHDD, setTablicaTOPDyskHDD] = useState<HDDWithWynik[]>([]);

    interface HDDWithWynik extends HDD {
        Wynik: number;
    }

    const sumaSuwakDyskHDD = DanePojemnoscDyskHDD + DaneWydajnoscDyskHDD;

    const arrayPojemnoscDyskHDD: number[] = [];
    const arrayWydajnoscDyskHDD: number[] = [];

    const metodaSAWDyskHDD = () => {
        arrayDyskiHDD.forEach(dysk => {
            arrayPojemnoscDyskHDD.push((dysk.Pojemnosc / MAXPojemnoscDyskHDD) * (DanePojemnoscDyskHDD / sumaSuwakDyskHDD));
            arrayWydajnoscDyskHDD.push((dysk.Predkosc / MAXWydajnoscDyskHDD) * (DaneWydajnoscDyskHDD / sumaSuwakDyskHDD));
        });

        const arrayWynikiDyskHDD: HDDWithWynik[] = arrayDyskiHDD.map((dysk, i) => ({
            Wynik: arrayPojemnoscDyskHDD[i] + arrayWydajnoscDyskHDD[i],
            ...dysk
        }));

        arrayWynikiDyskHDD.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPDyskHDD(arrayWynikiDyskHDD);
    };

    //OBUDOWY
    const [DaneWentylatoryObudowa, setDaneWentylatoryObudowa] = useState(50);
    const [DanePodswietlenieObudowa, setDanePodswietlenieObudowa] = useState(50);
    const [DaneMAXWentylatoryObudowa, setDaneMAXWentylatoryObudowa] = useState(50);
    const [DaneSzkloObudowa, setDaneSzkloObudowa] = useState(50);
    const [DaneWielkoscObudowa, setDaneWielkoscObudowa] = useState(50);
    const [DaneCenaObudowa, setDaneCenaObudowa] = useState(414);

    const [MAXWentylatoryObudowa, setMAXWentylatoryObudowa] = useState(0);
    const [MAXPodswietlenieObudowa, setMAXPodswietlenieObudowa] = useState(0);
    const [MAXMAXWentylatoryObudowa, setMAXMAXWentylatoryObudowa] = useState(0);
    const [MAXSzkloObudowa, setMAXSzkloObudowa] = useState(0);
    const [MAXWielkoscObudowa, setMAXWielkoscObudowa] = useState(0);
    const [MINCenaObudowa, setMINCenaObudowa] = useState(0);
    const [MAXCenaObudowa, setMAXCenaObudowa] = useState(0);

    useEffect(() => {
        if (MINCenaObudowa !== 0 && MAXCenaObudowa !== 0) {
            const middleCenaObudowa = (MINCenaObudowa + MAXCenaObudowa) / 2;
            setDaneCenaObudowa(middleCenaObudowa);
        }
    }, [MINCenaObudowa, MAXCenaObudowa]);

    const [tablicaTOPObudowa, setTablicaTOPObudowa] = useState<CaseWithWynik[]>([]);

    interface CaseWithWynik extends Case {
        Wynik: number;
    }

    const sumaSuwakObudowa = [DaneWentylatoryObudowa, DanePodswietlenieObudowa, DaneMAXWentylatoryObudowa, DaneSzkloObudowa, DaneWielkoscObudowa].reduce((a, b) => a + b, 0);

    const arrayWentylatoryObudowa: number[] = [];
    const arrayPodswietlenieObudowa: number[] = [];
    const arrayMAXWentylatoryObudowa: number[] = [];
    const arraySzkloObudowa: number[] = [];
    const arrayWielkoscObudowa: number[] = [];

    const metodaSAWObudowa = () => {
        arrayObudowy.forEach(obudowa => {
            arrayWentylatoryObudowa.push((obudowa.Wentylatory / MAXWentylatoryObudowa) * (DaneWentylatoryObudowa / sumaSuwakObudowa));
            arrayPodswietlenieObudowa.push((obudowa.Podswietlenie / MAXPodswietlenieObudowa) * (DanePodswietlenieObudowa / sumaSuwakObudowa));
            arrayMAXWentylatoryObudowa.push((obudowa.MAXWentylatory / MAXMAXWentylatoryObudowa) * (DaneMAXWentylatoryObudowa / sumaSuwakObudowa));
            arraySzkloObudowa.push((obudowa.Szklo / MAXSzkloObudowa) * (DaneSzkloObudowa / sumaSuwakObudowa));
            arrayWielkoscObudowa.push((obudowa.Wielkosc / MAXWielkoscObudowa) * (DaneWielkoscObudowa / sumaSuwakObudowa));
        });

        const arrayWynikiObudowa: CaseWithWynik[] = arrayObudowy.map((obudowa, i) => ({
            Wynik: arrayWentylatoryObudowa[i] + arrayPodswietlenieObudowa[i] + arrayMAXWentylatoryObudowa[i] + arraySzkloObudowa[i] + arrayWielkoscObudowa[i],
            ...obudowa
        }));

        arrayWynikiObudowa.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPObudowa(arrayWynikiObudowa);
    };

    let idProcesor = 0;

    let idKartaGraficzna = 0;

    let idPlytaGlowna = 0;


    let licznikWynikow = function () {
        const liczbaWynikow = document.querySelectorAll('.KartaWynik').length;
        setIleWynikow(liczbaWynikow);
    };

    useEffect(() => {
        licznikWynikow()
    }, [licznikWynikow]);

    useEffect(() => {
        zapiszDanedoTablicy();
    }, [licznikWalidacja1, licznikWalidacja2, licznikWalidacja3, licznikWalidacja4, licznikWalidacja5, licznikWalidacja6, licznikWalidacja7, licznikWalidacja8, czyWyszukano]);

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            const currentTabIndex = parseInt(verticalActive.replace('tab', ''));
            if (currentTabIndex === 0 && licznikWalidacja1 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja1);
            } else if (currentTabIndex === 1 && licznikWalidacja2 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja2);
            } else if (currentTabIndex === 2 && licznikWalidacja3 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja3);
            } else if (currentTabIndex === 3 && licznikWalidacja4 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja4);
            } else if (currentTabIndex === 4 && licznikWalidacja5 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja5);
            } else if (currentTabIndex === 5 && licznikWalidacja6 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja6);
            } else if (currentTabIndex === 6 && licznikWalidacja7 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja7);
            } else if (currentTabIndex === 7 && licznikWalidacja8 === 0) {
                handleVerticalClick(currentTabIndex, setLicznikWalidacja8);
            }
        }
    };

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [verticalActive, licznikWalidacja1, licznikWalidacja2, licznikWalidacja3, licznikWalidacja4, licznikWalidacja5, licznikWalidacja6, licznikWalidacja7, licznikWalidacja8]);

    const handleSearch = () => {
        zapiszDanedoTablicy();
        metodaSAWProcesor();
        metodaSAWKartaGraficzna();
        metodaSAWPlytaGlowna();
        metodaSAWPamiecRAM();
        metodaSAWZasilacz();
        metodaSAWDyskSSD();
        metodaSAWDyskHDD();
        metodaSAWObudowa();
        licznikWynikow();
        setCzyWyszukano(true);
    };

    const handleRandom = () => {
        setDaneIloscRdzeniProcesor(Math.floor(Math.random() * 101));
        setDaneIntegraProcesor(Math.floor(Math.random() * 101));
        setDanePodkrecanieProcesor(Math.floor(Math.random() * 101));
        setDaneOszczednoscProcesor(Math.floor(Math.random() * 101));
        setDaneCenaProcesor(MINCenaProcesor + Math.floor(Math.random() * (MAXCenaProcesor - MINCenaProcesor + 1)));

        setDaneIloscRdzeniKartaGraficzna(Math.floor(Math.random() * 101));
        setDaneRayTracingKartaGraficzna(Math.floor(Math.random() * 101));
        setDanePamiecVRAMKartaGraficzna(Math.floor(Math.random() * 101));
        setDaneOszczednoscKartaGraficzna(Math.floor(Math.random() * 101));
        setDaneCenaKartaGraficzna(MINCenaKartaGraficzna + Math.floor(Math.random() * (MAXCenaKartaGraficzna - MINCenaKartaGraficzna + 1)));

        setDaneIloscGniazdRamPlytaGlowna(Math.floor(Math.random() * 101));
        setDaneIloscZlaczSataPlytaGlowna(Math.floor(Math.random() * 101));
        setDaneCenaPlytaGlowna(MINCenaPlytaGlowna + Math.floor(Math.random() * (MAXCenaPlytaGlowna - MINCenaPlytaGlowna + 1)));

        setDaneIloscPamieciRam(Math.floor(Math.random() * 101));
        setDaneOpoznieniePamiecRam(Math.floor(Math.random() * 101));
        setDaneTaktowaniePamiecRam(Math.floor(Math.random() * 101));
        setDaneCenaPamiecRam(MINCenaPamiecRam + Math.floor(Math.random() * (MAXCenaPamiecRam - MINCenaPamiecRam + 1)));

        setDaneSprawnoscZasilacz(Math.floor(Math.random() * 101));
        setDaneMocZasilacz(Math.floor(Math.random() * 101));
        setDaneCenaZasilacz(MINCenaZasilacz + Math.floor(Math.random() * (MAXCenaZasilacz - MINCenaZasilacz + 1)));

        setDanePojemnoscDyskSSD(Math.floor(Math.random() * 101));
        setDaneWydajnoscDyskSSD(Math.floor(Math.random() * 101));
        setDaneCenaDyskSSD(MINCenaDyskSSD + Math.floor(Math.random() * (MAXCenaDyskSSD - MINCenaDyskSSD + 1)));

        setDanePojemnoscDyskHDD(Math.floor(Math.random() * 101));
        setDaneWydajnoscDyskHDD(Math.floor(Math.random() * 101));
        setDaneCenaDyskHDD(MINCenaDyskHDD + Math.floor(Math.random() * (MAXCenaDyskHDD - MINCenaDyskHDD + 1)));

        setDaneWentylatoryObudowa(Math.floor(Math.random() * 101));
        setDanePodswietlenieObudowa(Math.floor(Math.random() * 101));
        setDaneMAXWentylatoryObudowa(Math.floor(Math.random() * 101));
        setDaneSzkloObudowa(Math.floor(Math.random() * 101));
        setDaneWielkoscObudowa(Math.floor(Math.random() * 101));
        setDaneCenaObudowa(MINCenaObudowa + Math.floor(Math.random() * (MAXCenaObudowa - MINCenaObudowa + 1)));
    };

    return (
        <div className="container mx-auto p-4 space-y-8">
            <div className="space-y-8 p-4 sm:p-6 md:p-8 lg:p-12">
                <motion.div
                    className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5 }}
                >
                    {[{
                        title: "Personal Computer Configuration",
                        description: "Create your dream computer with our interactive application. Adjust the parameters to suit your needs, and we'll recommend the best configuration for you.",
                        image: Start,
                        button: "Start Now"
                    },
                        {
                            title: "Choose the Best Components",
                            description: "Select the best components based on your preferences. Our application helps you find the perfect balance between performance and price.",
                            image: Performance,
                            button: "Customize Now"
                        },
                        {
                            title: "Easy to Use",
                            description: "Our user-friendly interface makes it easy to configure and optimize your computer. Get started with just a few clicks.",
                            image: Easy,
                            button: "Get Started"
                        }].map((card, index) => (
                        <motion.div key={index} variants={slideIn} transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className="h-full">
                            <Card
                                className="flex flex-col items-center text-center bg-gray-100 shadow-lg rounded-lg p-6 h-full">
                                <CardHeader className="flex flex-col items-center text-center flex-grow rounded-md">
                                    <CardTitle className="text-2xl font-bold text-white">{card.title}</CardTitle>
                                    <CardDescription className="mt-2 text-gray-400">
                                        {card.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center flex-grow">
                                    <Image src={card.image} alt={card.title} width={128} height={128}
                                           className="mt-4 object-cover rounded-full" />
                                    <Button onClick={zapiszDanedoTablicy} className="mt-4">
                                        {card.button}
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeIn}
                            transition={{ duration: 0.5, delay: 0.2 }}>
                    <ScrollArea className="h-64 overflow-y-auto bg-gray-100 shadow-lg rounded-lg p-6">
                        <div className="p-4">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Why Choose Us?</h2>
                            <p className="text-gray-600">
                                Experience the best performance with our custom-built PCs. We provide a wide range of
                                components to choose from, ensuring that your computer meets all your needs.
                            </p>
                            <p className="text-gray-600 mt-2">
                                Our interactive application makes it easy to configure your computer, allowing you to
                                focus
                                on what's important – getting the best performance for your tasks.
                            </p>
                            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Our Features</h3>
                            <ul className="list-disc list-inside text-gray-600">
                                <li>High-quality components from top brands</li>
                                <li>Easy-to-use configuration tool</li>
                                <li>Expert recommendations</li>
                                <li>Competitive pricing</li>
                                <li>Fast and reliable shipping</li>
                            </ul>
                            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Customer Testimonials</h3>
                            <p className="text-gray-600 mt-2">
                                "The best PC building experience I've ever had! The recommendations were spot on and the
                                performance is incredible." - John Doe
                            </p>
                            <p className="text-gray-600 mt-2">
                                "I loved the ease of use and the expert advice. My new computer handles all my tasks
                                effortlessly." - Jane Smith
                            </p>
                            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Our Commitment</h3>
                            <p className="text-gray-600 mt-2">
                                We are committed to providing the best custom-built PCs tailored to your specific needs.
                                Our
                                team of experts is always available to assist you in making the right choice.
                            </p>
                            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Contact Us</h3>
                            <p className="text-gray-600 mt-2">
                                Have any questions? Reach out to our support team at support@custompcbuilder.com or call
                                us
                                at (123) 456-7890. We're here to help!
                            </p>
                        </div>
                        <ScrollBar />
                    </ScrollArea>
                </motion.div>

                <Carousel className="relative">
                    <CarouselContent className="flex">
                        {[{
                            title: "Advanced Customization",
                            description: "Tailor every aspect of your PC to meet your exact needs with our advanced customization options.",
                            image: Advanced,
                            button: "Explore Now"
                        },
                            {
                                title: "Optimized Performance",
                                description: "Ensure your PC delivers top performance with components perfectly matched to your needs.",
                                image: Customize,
                                button: "Optimize Now"
                            },
                            {
                                title: "Affordable Prices",
                                description: "Find the best components at the most affordable prices. Get the best value for your money.",
                                image: Prices,
                                button: "Discover Deals"
                            }].map((card, index) => (
                            <CarouselItem key={index} className="min-w-full">
                                <motion.div initial="hidden" animate="visible" variants={fadeIn}
                                            transition={{ duration: 0.5, delay: index * 0.2 }}>
                                    <Card
                                        className="flex flex-col items-center text-center bg-gray-100 shadow-lg rounded-lg p-6 h-full">
                                        <CardHeader
                                            className="flex flex-col items-center text-center flex-grow rounded-md">
                                            <CardTitle
                                                className="text-2xl font-bold text-white">{card.title}</CardTitle>
                                            <CardDescription className="mt-2 text-gray-400">
                                                {card.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent
                                            className="flex flex-col items-center justify-center flex-grow">
                                            <Image src={card.image} alt={card.title} width={128} height={128}
                                                   className="mt-4 object-cover rounded-full" />
                                            <Button onClick={zapiszDanedoTablicy} className="mt-4" variant={'tan'}>
                                                {card.button}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>

            <div className="bg-white rounded-lg animate-fade-in">
                {[licznikWalidacja1, licznikWalidacja2, licznikWalidacja3, licznikWalidacja4, licznikWalidacja5, licznikWalidacja6, licznikWalidacja7, licznikWalidacja8].every(val => val === 1) ? (
                    <div className="flex justify-center items-center mt-8 space-x-4">
                        <Button
                            ref={buttonRef}
                            onClick={handleSearch}
                            variant="tan"
                            className="px-6 py-3 text-white rounded-md shadow-lg hover:bg-tan-600 transition duration-300 transform hover:-translate-y-1"
                        >
                            SEARCH FOR COMPUTER CONFIGURATIONS
                        </Button>
                        <Button
                            onClick={handleRandom}
                            variant="default"
                            className="px-6 py-3 text-white rounded-md shadow-lg bg-yellow-500 transition duration-300 transform hover:-translate-y-1"
                        >
                            RANDOM
                        </Button>
                    </div>
                ) : (
                    <Tabs defaultValue="tab0" value={verticalActive} className="w-full">
                        <TabsList className="flex flex-col md:flex-row md:space-x-4 h-full whitespace-nowrap">
                            {['Processor', 'Graphics Card', 'Motherboard', 'RAM', 'Power Supply', 'SSD', 'HDD', 'Case'].map((label, index) => (
                                <TabsTrigger
                                    key={index}
                                    value={`tab${index}`}
                                    ref={(el) => {
                                        tabRefs.current[index] = el;
                                    }}
                                    className="p-2"
                                >
                                    {label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        <TabsContent value="tab0" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">Processor</h2>
                                <div className="mt-4">
                                    <Label>How much do you care about the number of cores?</Label>
                                    <Slider defaultValue={[DaneIloscRdzeniProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscRdzeniProcesor(e[0])} className={'my-2'} />
                                    <p>{DaneIloscRdzeniProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about the processor having an integrated graphics
                                        card?</Label>
                                    <Slider defaultValue={[DaneIntegraProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneIntegraProcesor(e[0])} className={'my-2'} />
                                    <p>{DaneIntegraProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about overclocking your processor?</Label>
                                    <Slider defaultValue={[DanePodkrecanieProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDanePodkrecanieProcesor(e[0])} className={'my-2'} />
                                    <p>{DanePodkrecanieProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is saving CPU power to you?</Label>
                                    <Slider defaultValue={[DaneOszczednoscProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneOszczednoscProcesor(e[0])} className={'my-2'} />
                                    <p>{DaneOszczednoscProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum processor price</Label>
                                    <Slider defaultValue={[DaneCenaProcesor]} min={MINCenaProcesor}
                                            max={MAXCenaProcesor} step={1}
                                            onValueChange={(e) => setDaneCenaProcesor(e[0])} className={'my-2'} />
                                    <p>{DaneCenaProcesor} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick2('tab1')} disabled={licznikWalidacja1 !== 0}
                                            className={`mt-4 ${licznikWalidacja1 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja1 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab1" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">Graphics Card</h2>
                                <div className="mt-4">
                                    <Label>How much do you care about the number of CUDA cores?</Label>
                                    <Slider defaultValue={[DaneIloscRdzeniKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscRdzeniKartaGraficzna(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneIloscRdzeniKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about your graphics card supporting Ray Tracing?</Label>
                                    <Slider defaultValue={[DaneRayTracingKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneRayTracingKartaGraficzna(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneRayTracingKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about VRAM?</Label>
                                    <Slider defaultValue={[DanePamiecVRAMKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDanePamiecVRAMKartaGraficzna(e[0])}
                                            className={'my-2'} />
                                    <p>{DanePamiecVRAMKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is graphics card power saving to you?</Label>
                                    <Slider defaultValue={[DaneOszczednoscKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneOszczednoscKartaGraficzna(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneOszczednoscKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum graphics card price</Label>
                                    <Slider defaultValue={[DaneCenaKartaGraficzna]} min={MINCenaKartaGraficzna}
                                            max={MAXCenaKartaGraficzna} step={1}
                                            onValueChange={(e) => setDaneCenaKartaGraficzna(e[0])} className={'my-2'} />
                                    <p>{DaneCenaKartaGraficzna} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick3('tab2')} disabled={licznikWalidacja2 !== 0}
                                            className={`mt-4 ${licznikWalidacja2 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja2 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab2" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">Motherboard</h2>
                                <div className="mt-4">
                                    <Label>How much do you care about the number of RAM slots?</Label>
                                    <Slider defaultValue={[DaneIloscGniazdRamPlytaGlowna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscGniazdRamPlytaGlowna(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneIloscGniazdRamPlytaGlowna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about the number of SATA connectors?</Label>
                                    <Slider defaultValue={[DaneIloscZlaczSataPlytaGlowna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscZlaczSataPlytaGlowna(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneIloscZlaczSataPlytaGlowna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum motherboard price</Label>
                                    <Slider defaultValue={[DaneCenaPlytaGlowna]} min={MINCenaPlytaGlowna}
                                            max={MAXCenaPlytaGlowna} step={1}
                                            onValueChange={(e) => setDaneCenaPlytaGlowna(e[0])} className={'my-2'} />
                                    <p>{DaneCenaPlytaGlowna} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick4('tab3')} disabled={licznikWalidacja3 !== 0}
                                            className={`mt-4 ${licznikWalidacja3 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja3 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab3" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">RAM</h2>
                                <div className="mt-4">
                                    <Label>How much do you care about the amount of RAM?</Label>
                                    <Slider defaultValue={[DaneIloscPamieciRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscPamieciRam(e[0])} className={'my-2'} />
                                    <p>{DaneIloscPamieciRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about RAM latency speed?</Label>
                                    <Slider defaultValue={[DaneOpoznieniePamiecRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneOpoznieniePamiecRam(e[0])} className={'my-2'} />
                                    <p>{DaneOpoznieniePamiecRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about RAM clock speeds?</Label>
                                    <Slider defaultValue={[DaneTaktowaniePamiecRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneTaktowaniePamiecRam(e[0])} className={'my-2'} />
                                    <p>{DaneTaktowaniePamiecRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum RAM price</Label>
                                    <Slider defaultValue={[DaneCenaPamiecRam]} min={MINCenaPamiecRam}
                                            max={MAXCenaPamiecRam} step={1}
                                            onValueChange={(e) => setDaneCenaPamiecRam(e[0])} className={'my-2'} />
                                    <p>{DaneCenaPamiecRam} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick5('tab4')} disabled={licznikWalidacja4 !== 0}
                                            className={`mt-4 ${licznikWalidacja4 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja4 !== 0 ? 'DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab4" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">Power Supply</h2>
                                <div className="mt-4">
                                    <Label>How important is the efficiency of your power supply to you?</Label>
                                    <Slider defaultValue={[DaneSprawnoscZasilacz]} max={100} step={1}
                                            onValueChange={(e) => setDaneSprawnoscZasilacz(e[0])} className={'my-2'} />
                                    <p>{DaneSprawnoscZasilacz / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How much do you care about the maximum power of the power supply?</Label>
                                    <Slider defaultValue={[DaneMocZasilacz]} max={100} step={1}
                                            onValueChange={(e) => setDaneMocZasilacz(e[0])} className={'my-2'} />
                                    <p>{DaneMocZasilacz / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum power supply price</Label>
                                    <Slider defaultValue={[DaneCenaZasilacz]} min={MINCenaZasilacz}
                                            max={MAXCenaZasilacz} step={1}
                                            onValueChange={(e) => setDaneCenaZasilacz(e[0])} className={'my-2'} />
                                    <p>{DaneCenaZasilacz} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick6('tab5')} disabled={licznikWalidacja5 !== 0}
                                            className={`mt-4 ${licznikWalidacja5 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja5 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab5" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">SSD</h2>
                                <div className="mt-4">
                                    <Label>How important is disk capacity to you?</Label>
                                    <Slider defaultValue={[DanePojemnoscDyskSSD]} max={100} step={1}
                                            onValueChange={(e) => setDanePojemnoscDyskSSD(e[0])} className={'my-2'} />
                                    <p>{DanePojemnoscDyskSSD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is disk performance to you?</Label>
                                    <Slider defaultValue={[DaneWydajnoscDyskSSD]} max={100} step={1}
                                            onValueChange={(e) => setDaneWydajnoscDyskSSD(e[0])} className={'my-2'} />
                                    <p>{DaneWydajnoscDyskSSD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum SSD price</Label>
                                    <Slider defaultValue={[DaneCenaDyskSSD]} min={MINCenaDyskSSD} max={MAXCenaDyskSSD}
                                            step={1} onValueChange={(e) => setDaneCenaDyskSSD(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneCenaDyskSSD} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick7('tab6')} disabled={licznikWalidacja6 !== 0}
                                            className={`mt-4 ${licznikWalidacja6 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja6 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab6" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">HDD</h2>
                                <div className="mt-4">
                                    <Label>How important is disk capacity to you?</Label>
                                    <Slider defaultValue={[DanePojemnoscDyskHDD]} max={100} step={1}
                                            onValueChange={(e) => setDanePojemnoscDyskHDD(e[0])} className={'my-2'} />
                                    <p>{DanePojemnoscDyskHDD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is disk performance to you?</Label>
                                    <Slider defaultValue={[DaneWydajnoscDyskHDD]} max={100} step={1}
                                            onValueChange={(e) => setDaneWydajnoscDyskHDD(e[0])} className={'my-2'} />
                                    <p>{DaneWydajnoscDyskHDD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum HDD price</Label>
                                    <Slider defaultValue={[DaneCenaDyskHDD]} min={MINCenaDyskHDD} max={MAXCenaDyskHDD}
                                            step={1} onValueChange={(e) => setDaneCenaDyskHDD(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneCenaDyskHDD} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick8('tab7')} disabled={licznikWalidacja7 !== 0}
                                            className={`mt-4 ${licznikWalidacja7 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja7 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab7" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold">Case</h2>
                                <div className="mt-4">
                                    <Label>How important is the number of fans in the case to you?</Label>
                                    <Slider defaultValue={[DaneWentylatoryObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneWentylatoryObudowa(e[0])} className={'my-2'} />
                                    <p>{DaneWentylatoryObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is it to you that the case is illuminated?</Label>
                                    <Slider defaultValue={[DanePodswietlenieObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDanePodswietlenieObudowa(e[0])}
                                            className={'my-2'} />
                                    <p>{DanePodswietlenieObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is it to you to be able to upgrade your case?</Label>
                                    <Slider defaultValue={[DaneMAXWentylatoryObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneMAXWentylatoryObudowa(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneMAXWentylatoryObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is it to you that the case has a glass side panel?</Label>
                                    <Slider defaultValue={[DaneSzkloObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneSzkloObudowa(e[0])} className={'my-2'} />
                                    <p>{DaneSzkloObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>How important is it for you that the housing is large?</Label>
                                    <Slider defaultValue={[DaneWielkoscObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneWielkoscObudowa(e[0])} className={'my-2'} />
                                    <p>{DaneWielkoscObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label>Select the maximum case price</Label>
                                    <Slider defaultValue={[DaneCenaObudowa]} min={MINCenaObudowa} max={MAXCenaObudowa}
                                            step={1} onValueChange={(e) => setDaneCenaObudowa(e[0])}
                                            className={'my-2'} />
                                    <p>{DaneCenaObudowa} zł</p>
                                </div>
                                <div className="flex mt-4">
                                    <Button onClick={() => handleVerticalClick9('tab8')} disabled={licznikWalidacja8 !== 0}
                                            className={`mt-4 ${licznikWalidacja8 !== 0 ? 'bg-gray-500' : 'bg-cyan-700'} text-white px-4 py-2 rounded mr-4`}>
                                        {licznikWalidacja8 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandom}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                )}
            </div>

            <div className="mt-4">
                {czyWyszukano && (
                    <div className="flex flex-col lg:flex-row">
                        {ileWynikow !== 0 && (
                            <Card className="mb-3 bg-gray-100 w-full lg:w-1/4 lg:mr-4">
                                <CardHeader
                                    className={`tytulKarta ${
                                        ileWynikow !== 8
                                            ? "bg-red-500 text-white animate-pulse"
                                            : "bg-cyan-700 text-black"
                                    }`}
                                >
                                    <CardTitle className="flex items-center">
                                        {ileWynikow !== 8 && (
                                            <svg
                                                className="w-24 h-24 mr-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
                                                ></path>
                                            </svg>
                                        )}
                                        {ileWynikow === 8
                                            ? "YOU ARE NOT SATISFIED? TRY TO CHANGE THE RATINGS OF THE COMPONENTS"
                                            : "THE COMPONENT'S PRICE IS SET TOO LOW. CHANGE THE PRICE TO GET THE CORRECT RESULTS"}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="tekstKarta" id="kartaFINAL">
                                    <div className="mt-4">
                                        <Label>Select the maximum processor price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaProcesor]}
                                            min={MINCenaProcesor}
                                            max={MAXCenaProcesor}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaProcesor(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaProcesor} zł</p>
                                    </div>

                                    <div className="mt-4">
                                        <Label>Select the maximum graphics card price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaKartaGraficzna]}
                                            min={MINCenaKartaGraficzna}
                                            max={MAXCenaKartaGraficzna}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaKartaGraficzna(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaKartaGraficzna} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum motherboard price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaPlytaGlowna]}
                                            min={MINCenaPlytaGlowna}
                                            max={MAXCenaPlytaGlowna}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaPlytaGlowna(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaPlytaGlowna} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum RAM price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaPamiecRam]}
                                            min={MINCenaPamiecRam}
                                            max={MAXCenaPamiecRam}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaPamiecRam(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaPamiecRam} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum power supply price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaZasilacz]}
                                            min={MINCenaZasilacz}
                                            max={MAXCenaZasilacz}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaZasilacz(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaZasilacz} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum SSD price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaDyskSSD]}
                                            min={MINCenaDyskSSD}
                                            max={MAXCenaDyskSSD}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaDyskSSD(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaDyskSSD} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum HDD price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaDyskHDD]}
                                            min={MINCenaDyskHDD}
                                            max={MAXCenaDyskHDD}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaDyskHDD(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaDyskHDD} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label>Select the maximum case price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaObudowa]}
                                            min={MINCenaObudowa}
                                            max={MAXCenaObudowa}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaObudowa(e[0])}
                                            className={'my-2'}
                                        />
                                        <p>{DaneCenaObudowa} zł</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                        <div className="flex-1 p-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {listaProcesor(tablicaTOPProcesor, DaneCenaProcesor)}
                                {listaKartaGraficzna(tablicaTOPKartaGraficzna, DaneCenaKartaGraficzna)}
                                {listaPlytaGlowna(tablicaTOPPlytaGlowna, tablicaTOPProcesor, idProcesor, DaneCenaPlytaGlowna)}
                                {listaPamiecRam(tablicaTOPPamiecRam, tablicaTOPPlytaGlowna, idPlytaGlowna, DaneCenaPamiecRam)}
                                {listaZasilacze(tablicaTOPZasilacz, tablicaTOPKartaGraficzna, idKartaGraficzna, DaneCenaZasilacz)}
                                {listaDyskiSSD(tablicaTOPDyskSSD, DaneCenaDyskSSD)}
                                {listaDyskiHDD(tablicaTOPDyskHDD, DaneCenaDyskHDD)}
                                {listaObudowa(tablicaTOPObudowa, tablicaTOPPlytaGlowna, idPlytaGlowna, DaneCenaObudowa)}
                            </div>
                        </div>
                    </div>
                )}
                <div className="text-center mt-4">
                    <Button
                        onClick={() => window.location.reload()}
                        className="bg-cyan-700 text-white px-4 py-2 rounded"
                    >
                        CONFIGURE AGAIN
                    </Button>
                </div>
            </div>
        </div>
    )
}


export default Obliczenia;

