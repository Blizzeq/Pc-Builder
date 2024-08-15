import React, { useEffect, useState, useRef } from 'react';
import { cases } from '@/data/cases';
import { processors } from '@/data/processors';
import { powerSupplies } from '@/data/powerSupplies';
import { motherboards } from '@/data/motherboards';
import { ram } from '@/data/ram';
import { graphicsCards } from '@/data/graphicsCards';
import { ssds } from '@/data/ssds';
import { hdds } from '@/data/hdds';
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
import {useProcessorCalculations} from "@/ComponentsCalculations/ProcessorCalculations";
import {useGraphicsCardCalculations} from "@/ComponentsCalculations/GraphicsCardCalculations";
import {useMotherboardCalculations} from "@/ComponentsCalculations/MotherboardCalculations";
import {useRAMCalculations} from "@/ComponentsCalculations/RAMCalculations";
import {usePowerSupplyCalculations} from "@/ComponentsCalculations/PowerSupplyCalculations";
import {useSSDCalculations} from "@/ComponentsCalculations/SSDCalculations";
import {useHDDCalculations} from "@/ComponentsCalculations/HDDCalculations";
import {useCaseCalculations} from "@/ComponentsCalculations/CaseCalculations";
import {handleRandom} from "@/utils/RandomDataGenerator";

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
    const {
        DaneIloscRdzeniProcesor,
        setDaneIloscRdzeniProcesor,
        DaneIntegraProcesor,
        setDaneIntegraProcesor,
        DanePodkrecanieProcesor,
        setDanePodkrecanieProcesor,
        DaneOszczednoscProcesor,
        setDaneOszczednoscProcesor,
        DaneCenaProcesor,
        setDaneCenaProcesor,
        MAXiloscRdzeniProcesor,
        setMAXiloscRdzeniProcesor,
        MAXIntegraProcesor,
        setMAXIntegraProcesor,
        MAXPodkrecanieProcesor,
        setMAXPodkrecanieProcesor,
        MINOszczednoscProcesor,
        setMINOszczednoscProcesor,
        MINCenaProcesor,
        setMINCenaProcesor,
        MAXCenaProcesor,
        setMAXCenaProcesor,
        tablicaTOPProcesor,
        metodaSAWProcesor
    } = useProcessorCalculations();

    //KARTA GRAFICZNA
    const {
        DaneIloscRdzeniKartaGraficzna,
        setDaneIloscRdzeniKartaGraficzna,
        DaneRayTracingKartaGraficzna,
        setDaneRayTracingKartaGraficzna,
        DanePamiecVRAMKartaGraficzna,
        setDanePamiecVRAMKartaGraficzna,
        DaneOszczednoscKartaGraficzna,
        setDaneOszczednoscKartaGraficzna,
        DaneCenaKartaGraficzna,
        setDaneCenaKartaGraficzna,
        MAXiloscRdzeniKartaGraficzna,
        setMAXiloscRdzeniKartaGraficzna,
        MAXRayTracingKartaGraficzna,
        setMAXRayTracingKartaGraficzna,
        MAXPamiecVRAMKartaGraficzna,
        setMAXPamiecVRAMKartaGraficzna,
        MINOszczednoscKartaGraficzna,
        setMINOszczednoscKartaGraficzna,
        MINCenaKartaGraficzna,
        setMINCenaKartaGraficzna,
        MAXCenaKartaGraficzna,
        setMAXCenaKartaGraficzna,
        tablicaTOPKartaGraficzna,
        metodaSAWKartaGraficzna
    } = useGraphicsCardCalculations();


    //PLYTA GLOWNA
    const {
        DaneIloscGniazdRamPlytaGlowna,
        setDaneIloscGniazdRamPlytaGlowna,
        DaneIloscZlaczSataPlytaGlowna,
        setDaneIloscZlaczSataPlytaGlowna,
        DaneCenaPlytaGlowna,
        setDaneCenaPlytaGlowna,
        MAXIloscGniazdRamPlytaGlowna,
        setMAXIloscGniazdRamPlytaGlowna,
        MAXIloscZlaczSataPlytaGlowna,
        setMAXIloscZlaczSataPlytaGlowna,
        MINCenaPlytaGlowna,
        setMINCenaPlytaGlowna,
        MAXCenaPlytaGlowna,
        setMAXCenaPlytaGlowna,
        tablicaTOPPlytaGlowna,
        metodaSAWPlytaGlowna
    } = useMotherboardCalculations();


    //TABS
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
    const {
        DaneIloscPamieciRam,
        setDaneIloscPamieciRam,
        DaneOpoznieniePamiecRam,
        setDaneOpoznieniePamiecRam,
        DaneTaktowaniePamiecRam,
        setDaneTaktowaniePamiecRam,
        DaneCenaPamiecRam,
        setDaneCenaPamiecRam,
        MAXIloscPamieciRam,
        setMAXIloscPamieciRam,
        MINOpoznieniePamiecRam,
        setMINOpoznieniePamiecRam,
        MAXTaktowaniePamiecRam,
        setMAXTaktowaniePamiecRam,
        MINCenaPamiecRam,
        setMINCenaPamiecRam,
        MAXCenaPamiecRam,
        setMAXCenaPamiecRam,
        tablicaTOPPamiecRam,
        metodaSAWPamiecRAM
    } = useRAMCalculations();

    //ZASILACZ
    const {
        DaneSprawnoscZasilacz,
        setDaneSprawnoscZasilacz,
        DaneMocZasilacz,
        setDaneMocZasilacz,
        DaneCenaZasilacz,
        setDaneCenaZasilacz,
        MaxSprawnoscZasilacz,
        setMaxSprawnoscZasilacz,
        MaxMocZasilacz,
        setMaxMocZasilacz,
        MINCenaZasilacz,
        setMINCenaZasilacz,
        MAXCenaZasilacz,
        setMAXCenaZasilacz,
        tablicaTOPZasilacz,
        metodaSAWZasilacz
    } = usePowerSupplyCalculations();

    //DYSKSSD
    const {
        DanePojemnoscDyskSSD,
        setDanePojemnoscDyskSSD,
        DaneWydajnoscDyskSSD,
        setDaneWydajnoscDyskSSD,
        DaneCenaDyskSSD,
        setDaneCenaDyskSSD,
        MAXPojemnoscDyskSSD,
        setMAXPojemnoscDyskSSD,
        MAXWydajnoscDyskSSD,
        setMAXWydajnoscDyskSSD,
        MINCenaDyskSSD,
        setMINCenaDyskSSD,
        MAXCenaDyskSSD,
        setMAXCenaDyskSSD,
        tablicaTOPDyskSSD,
        metodaSAWDyskSSD
    } = useSSDCalculations();

    //DYSKHDD
    const {
        DanePojemnoscDyskHDD,
        setDanePojemnoscDyskHDD,
        DaneWydajnoscDyskHDD,
        setDaneWydajnoscDyskHDD,
        DaneCenaDyskHDD,
        setDaneCenaDyskHDD,
        MAXPojemnoscDyskHDD,
        setMAXPojemnoscDyskHDD,
        MAXWydajnoscDyskHDD,
        setMAXWydajnoscDyskHDD,
        MINCenaDyskHDD,
        setMINCenaDyskHDD,
        MAXCenaDyskHDD,
        setMAXCenaDyskHDD,
        tablicaTOPDyskHDD,
        metodaSAWDyskHDD
    } = useHDDCalculations();

    //OBUDOWY
    const {
        DaneWentylatoryObudowa,
        setDaneWentylatoryObudowa,
        DanePodswietlenieObudowa,
        setDanePodswietlenieObudowa,
        DaneMAXWentylatoryObudowa,
        setDaneMAXWentylatoryObudowa,
        DaneSzkloObudowa,
        setDaneSzkloObudowa,
        DaneWielkoscObudowa,
        setDaneWielkoscObudowa,
        DaneCenaObudowa,
        setDaneCenaObudowa,
        MAXWentylatoryObudowa,
        setMAXWentylatoryObudowa,
        MAXPodswietlenieObudowa,
        setMAXPodswietlenieObudowa,
        MAXMAXWentylatoryObudowa,
        setMAXMAXWentylatoryObudowa,
        MAXSzkloObudowa,
        setMAXSzkloObudowa,
        MAXWielkoscObudowa,
        setMAXWielkoscObudowa,
        MINCenaObudowa,
        setMINCenaObudowa,
        MAXCenaObudowa,
        setMAXCenaObudowa,
        tablicaTOPObudowa,
        metodaSAWObudowa
    } = useCaseCalculations();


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

    const handleRandomClick = () => {
        handleRandom(
            setDaneIloscRdzeniProcesor,
            setDaneIntegraProcesor,
            setDanePodkrecanieProcesor,
            setDaneOszczednoscProcesor,
            setDaneCenaProcesor,
            MINCenaProcesor,
            MAXCenaProcesor,
            setDaneIloscRdzeniKartaGraficzna,
            setDaneRayTracingKartaGraficzna,
            setDanePamiecVRAMKartaGraficzna,
            setDaneOszczednoscKartaGraficzna,
            setDaneCenaKartaGraficzna,
            MINCenaKartaGraficzna,
            MAXCenaKartaGraficzna,
            setDaneIloscGniazdRamPlytaGlowna,
            setDaneIloscZlaczSataPlytaGlowna,
            setDaneCenaPlytaGlowna,
            MINCenaPlytaGlowna,
            MAXCenaPlytaGlowna,
            setDaneIloscPamieciRam,
            setDaneOpoznieniePamiecRam,
            setDaneTaktowaniePamiecRam,
            setDaneCenaPamiecRam,
            MINCenaPamiecRam,
            MAXCenaPamiecRam,
            setDaneSprawnoscZasilacz,
            setDaneMocZasilacz,
            setDaneCenaZasilacz,
            MINCenaZasilacz,
            MAXCenaZasilacz,
            setDanePojemnoscDyskSSD,
            setDaneWydajnoscDyskSSD,
            setDaneCenaDyskSSD,
            MINCenaDyskSSD,
            MAXCenaDyskSSD,
            setDanePojemnoscDyskHDD,
            setDaneWydajnoscDyskHDD,
            setDaneCenaDyskHDD,
            MINCenaDyskHDD,
            MAXCenaDyskHDD,
            setDaneWentylatoryObudowa,
            setDanePodswietlenieObudowa,
            setDaneMAXWentylatoryObudowa,
            setDaneSzkloObudowa,
            setDaneWielkoscObudowa,
            setDaneCenaObudowa,
            MINCenaObudowa,
            MAXCenaObudowa
        );
    };

    return (
        <div className="container mx-auto p-4 space-y-8">
            <div className="space-y-8 p-4 sm:p-6 md:p-8 lg:p-12">
                <motion.div
                    className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{duration: 0.5}}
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
                        <motion.div key={index} variants={slideIn} transition={{duration: 0.5, delay: index * 0.2}}
                                    className="h-full">
                            <Card
                                className="flex flex-col items-center text-center bg-coolGray dark:bg-midnightBlue shadow-custom-light hover:shadow-custom-dark rounded-custom-lg p-6 h-full transition-shadow duration-200">
                                <CardHeader className="flex flex-col items-center text-center flex-grow rounded-md">
                                    <CardTitle className="text-2xl font-bold text-electricBlue dark:text-blue-950">
                                        {card.title}
                                    </CardTitle>
                                    <CardDescription className="mt-2 text-coolGray dark:text-alabasterWhite">
                                        {card.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center flex-grow">
                                    <Image src={card.image} alt={card.title} width={128} height={128}
                                           className="mt-4 object-cover rounded-full"/>
                                    <Button onClick={zapiszDanedoTablicy}
                                            className="mt-4 bg-electricBlue text-white px-6 py-3 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200">
                                        {card.button}
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeIn}
                            transition={{duration: 0.5, delay: 0.2}}>
                    <ScrollArea
                        className="h-64 overflow-y-auto bg-coolGray dark:bg-midnightBlue shadow-custom-light rounded-custom-lg p-6">
                        <div className="p-4">
                            <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90 mb-4">Why
                                Choose Us?</h2>
                            <p className="text-midnightBlue dark:text-alabasterWhite">
                                Experience the best performance with our custom-built PCs. We provide a wide range of
                                components to choose from, ensuring that your computer meets all your needs.
                            </p>
                            <p className="text-midnightBlue dark:text-alabasterWhite mt-2">
                                Our interactive application makes it easy to configure your computer, allowing you to
                                focus on what&apos;s important – getting the best performance for your tasks.
                            </p>
                            <h3 className="text-xl font-semibold text-electricBlue dark:text-electricBlue/90 mt-6 mb-2">Our
                                Features</h3>
                            <ul className="list-disc list-inside text-midnightBlue dark:text-alabasterWhite">
                                <li>High-quality components from top brands</li>
                                <li>Easy-to-use configuration tool</li>
                                <li>Expert recommendations</li>
                                <li>Competitive pricing</li>
                                <li>Fast and reliable shipping</li>
                            </ul>
                            <h3 className="text-xl font-semibold text-electricBlue dark:text-electricBlue/90 mt-6 mb-2">Customer
                                Testimonials</h3>
                            <p className="text-midnightBlue dark:text-alabasterWhite mt-2">
                                &quot;The best PC building experience I&apos;ve ever had! The recommendations were spot
                                on and the
                                performance is incredible.&quot; - John Doe
                            </p>
                            <p className="text-midnightBlue dark:text-alabasterWhite mt-2">
                                &quot;I loved the ease of use and the expert advice. My new computer handles all my
                                tasks effortlessly.&quot; - Jane Smith
                            </p>
                            <h3 className="text-xl font-semibold text-electricBlue dark:text-electricBlue/90 mt-6 mb-2">Our
                                Commitment</h3>
                            <p className="text-midnightBlue dark:text-alabasterWhite mt-2">
                                We are committed to providing the best custom-built PCs tailored to your specific needs.
                                Our team of experts is always available to assist you in making the right choice.
                            </p>
                            <h3 className="text-xl font-semibold text-electricBlue dark:text-electricBlue/90 mt-6 mb-2">Contact
                                Us</h3>
                            <p className="text-midnightBlue dark:text-alabasterWhite mt-2">
                                Have any questions? Reach out to our support team at support@custompcbuilder.com or call
                                us at (123) 456-7890. We&apos;re here to help!
                            </p>
                        </div>
                        <ScrollBar/>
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
                                            transition={{duration: 0.5, delay: index * 0.2}}>
                                    <Card
                                        className="flex flex-col items-center text-center bg-coolGray dark:bg-midnightBlue shadow-custom-light hover:shadow-custom-dark rounded-custom-lg p-6 h-full transition-shadow duration-200">
                                        <CardHeader
                                            className="flex flex-col items-center text-center flex-grow rounded-md">
                                            <CardTitle
                                                className="text-2xl font-bold text-electricBlue dark:text-blue-950">{card.title}</CardTitle>
                                            <CardDescription
                                                className="mt-2 text-alabasterWhite dark:text-alabasterWhite">
                                                {card.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent
                                            className="flex flex-col items-center justify-center flex-grow">
                                            <Image src={card.image} alt={card.title} width={128} height={128}
                                                   className="mt-4 object-cover rounded-full"/>
                                            <Button onClick={zapiszDanedoTablicy}
                                                    className="mt-4 bg-electricBlue text-white px-6 py-3 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200">
                                                {card.button}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious/>
                    <CarouselNext/>
                </Carousel>
            </div>

            <div className="bg-coolGray dark:bg-electricBlue/10 rounded-custom-lg animate-fade-in py-8">
                {[licznikWalidacja1, licznikWalidacja2, licznikWalidacja3, licznikWalidacja4, licznikWalidacja5, licznikWalidacja6, licznikWalidacja7, licznikWalidacja8].every(val => val === 1) ? (
                    <div className="flex justify-center items-center space-x-4 flex-col gap-4 sm:flex-row">
                        <Button
                            ref={buttonRef}
                            onClick={handleSearch}
                            className="px-6 py-3 bg-electricBlue text-white rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200 transform hover:-translate-y-1"
                        >
                            SEARCH FOR COMPUTER CONFIGURATIONS
                        </Button>
                        <Button
                            onClick={handleRandomClick}
                            className="px-6 py-3 bg-yellow-500 text-white rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200 transform hover:-translate-y-1"
                        >
                            RANDOM
                        </Button>
                    </div>
                ) : (
                    <Tabs defaultValue="tab0" value={verticalActive} className="w-full px-8">
                        <TabsList className="flex flex-col md:flex-row md:space-x-4 h-full whitespace-nowrap bg-white">
                            {['Processor', 'Graphics Card', 'Motherboard', 'RAM', 'Power Supply', 'SSD', 'HDD', 'Case'].map((label, index) => (
                                <TabsTrigger
                                    key={index}
                                    value={`tab${index}`}
                                    ref={(el) => {
                                        tabRefs.current[index] = el;
                                    }}
                                    className="p-2 text-electricBlue dark:text-alabasterWhite"
                                >
                                    {label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        <TabsContent value="tab0" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">Processor</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the number of cores?</Label>
                                    <Slider defaultValue={[DaneIloscRdzeniProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscRdzeniProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIloscRdzeniProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the processor having an integrated graphics card?</Label>
                                    <Slider defaultValue={[DaneIntegraProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneIntegraProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIntegraProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about overclocking your processor?</Label>
                                    <Slider defaultValue={[DanePodkrecanieProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDanePodkrecanieProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DanePodkrecanieProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is
                                        saving CPU power to you?</Label>
                                    <Slider defaultValue={[DaneOszczednoscProcesor]} max={100} step={1}
                                            onValueChange={(e) => setDaneOszczednoscProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneOszczednoscProcesor / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                        processor price</Label>
                                    <Slider defaultValue={[DaneCenaProcesor]} min={MINCenaProcesor}
                                            max={MAXCenaProcesor} step={1}
                                            onValueChange={(e) => setDaneCenaProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaProcesor} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick2('tab1')}
                                            disabled={licznikWalidacja1 !== 0}
                                            className={`mt-4 ${licznikWalidacja1 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja1 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab1" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">Graphics
                                    Card</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the number of CUDA cores?</Label>
                                    <Slider defaultValue={[DaneIloscRdzeniKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscRdzeniKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIloscRdzeniKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about your graphics card supporting Ray Tracing?</Label>
                                    <Slider defaultValue={[DaneRayTracingKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneRayTracingKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneRayTracingKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about VRAM?</Label>
                                    <Slider defaultValue={[DanePamiecVRAMKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDanePamiecVRAMKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DanePamiecVRAMKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is
                                        graphics card power saving to you?</Label>
                                    <Slider defaultValue={[DaneOszczednoscKartaGraficzna]} max={100} step={1}
                                            onValueChange={(e) => setDaneOszczednoscKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneOszczednoscKartaGraficzna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                        graphics card price</Label>
                                    <Slider defaultValue={[DaneCenaKartaGraficzna]} min={MINCenaKartaGraficzna}
                                            max={MAXCenaKartaGraficzna} step={1}
                                            onValueChange={(e) => setDaneCenaKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaKartaGraficzna} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick3('tab2')}
                                            disabled={licznikWalidacja2 !== 0}
                                            className={`mt-4 ${licznikWalidacja2 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja2 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab2" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">Motherboard</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the number of RAM slots?</Label>
                                    <Slider defaultValue={[DaneIloscGniazdRamPlytaGlowna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscGniazdRamPlytaGlowna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIloscGniazdRamPlytaGlowna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the number of SATA connectors?</Label>
                                    <Slider defaultValue={[DaneIloscZlaczSataPlytaGlowna]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscZlaczSataPlytaGlowna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIloscZlaczSataPlytaGlowna / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                        motherboard price</Label>
                                    <Slider defaultValue={[DaneCenaPlytaGlowna]} min={MINCenaPlytaGlowna}
                                            max={MAXCenaPlytaGlowna} step={1}
                                            onValueChange={(e) => setDaneCenaPlytaGlowna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaPlytaGlowna} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick4('tab3')}
                                            disabled={licznikWalidacja3 !== 0}
                                            className={`mt-4 ${licznikWalidacja3 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja3 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab3" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">RAM</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the amount of RAM?</Label>
                                    <Slider defaultValue={[DaneIloscPamieciRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneIloscPamieciRam(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneIloscPamieciRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about RAM latency speed?</Label>
                                    <Slider defaultValue={[DaneOpoznieniePamiecRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneOpoznieniePamiecRam(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneOpoznieniePamiecRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about RAM clock speeds?</Label>
                                    <Slider defaultValue={[DaneTaktowaniePamiecRam]} max={100} step={1}
                                            onValueChange={(e) => setDaneTaktowaniePamiecRam(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneTaktowaniePamiecRam / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum RAM
                                        price</Label>
                                    <Slider defaultValue={[DaneCenaPamiecRam]} min={MINCenaPamiecRam}
                                            max={MAXCenaPamiecRam} step={1}
                                            onValueChange={(e) => setDaneCenaPamiecRam(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaPamiecRam} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick5('tab4')}
                                            disabled={licznikWalidacja4 !== 0}
                                            className={`mt-4 ${licznikWalidacja4 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja4 !== 0 ? 'DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab4" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">Power
                                    Supply</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is the
                                        efficiency of your power supply to you?</Label>
                                    <Slider defaultValue={[DaneSprawnoscZasilacz]} max={100} step={1}
                                            onValueChange={(e) => setDaneSprawnoscZasilacz(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneSprawnoscZasilacz / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How much do you care
                                        about the maximum power of the power supply?</Label>
                                    <Slider defaultValue={[DaneMocZasilacz]} max={100} step={1}
                                            onValueChange={(e) => setDaneMocZasilacz(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneMocZasilacz / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                        power supply price</Label>
                                    <Slider defaultValue={[DaneCenaZasilacz]} min={MINCenaZasilacz}
                                            max={MAXCenaZasilacz} step={1}
                                            onValueChange={(e) => setDaneCenaZasilacz(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaZasilacz} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick6('tab5')}
                                            disabled={licznikWalidacja5 !== 0}
                                            className={`mt-4 ${licznikWalidacja5 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja5 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab5" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">SSD</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is disk
                                        capacity to you?</Label>
                                    <Slider defaultValue={[DanePojemnoscDyskSSD]} max={100} step={1}
                                            onValueChange={(e) => setDanePojemnoscDyskSSD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DanePojemnoscDyskSSD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is disk
                                        performance to you?</Label>
                                    <Slider defaultValue={[DaneWydajnoscDyskSSD]} max={100} step={1}
                                            onValueChange={(e) => setDaneWydajnoscDyskSSD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneWydajnoscDyskSSD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum SSD
                                        price</Label>
                                    <Slider defaultValue={[DaneCenaDyskSSD]} min={MINCenaDyskSSD} max={MAXCenaDyskSSD}
                                            step={1} onValueChange={(e) => setDaneCenaDyskSSD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaDyskSSD} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick7('tab6')}
                                            disabled={licznikWalidacja6 !== 0}
                                            className={`mt-4 ${licznikWalidacja6 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja6 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab6" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">HDD</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is disk
                                        capacity to you?</Label>
                                    <Slider defaultValue={[DanePojemnoscDyskHDD]} max={100} step={1}
                                            onValueChange={(e) => setDanePojemnoscDyskHDD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DanePojemnoscDyskHDD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is disk
                                        performance to you?</Label>
                                    <Slider defaultValue={[DaneWydajnoscDyskHDD]} max={100} step={1}
                                            onValueChange={(e) => setDaneWydajnoscDyskHDD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneWydajnoscDyskHDD / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum HDD
                                        price</Label>
                                    <Slider defaultValue={[DaneCenaDyskHDD]} min={MINCenaDyskHDD} max={MAXCenaDyskHDD}
                                            step={1} onValueChange={(e) => setDaneCenaDyskHDD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaDyskHDD} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick8('tab7')}
                                            disabled={licznikWalidacja7 !== 0}
                                            className={`mt-4 ${licznikWalidacja7 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja7 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        RANDOM
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="tab7" className="mt-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-electricBlue dark:text-electricBlue/90">Case</h2>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is the
                                        number of fans in the case to you?</Label>
                                    <Slider defaultValue={[DaneWentylatoryObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneWentylatoryObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneWentylatoryObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is it to
                                        you that the case is illuminated?</Label>
                                    <Slider defaultValue={[DanePodswietlenieObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDanePodswietlenieObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DanePodswietlenieObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is it to
                                        you to be able to upgrade your case?</Label>
                                    <Slider defaultValue={[DaneMAXWentylatoryObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneMAXWentylatoryObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneMAXWentylatoryObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is it to
                                        you that the case has a glass side panel?</Label>
                                    <Slider defaultValue={[DaneSzkloObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneSzkloObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneSzkloObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">How important is it
                                        for you that the housing is large?</Label>
                                    <Slider defaultValue={[DaneWielkoscObudowa]} max={100} step={1}
                                            onValueChange={(e) => setDaneWielkoscObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneWielkoscObudowa / 10}/10</p>
                                </div>
                                <div className="mt-4">
                                    <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                        case price</Label>
                                    <Slider defaultValue={[DaneCenaObudowa]} min={MINCenaObudowa} max={MAXCenaObudowa}
                                            step={1} onValueChange={(e) => setDaneCenaObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"/>
                                    <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaObudowa} zł</p>
                                </div>
                                <div className="flex mt-4 gap-4">
                                    <Button onClick={() => handleVerticalClick9('tab8')}
                                            disabled={licznikWalidacja8 !== 0}
                                            className={`mt-4 ${licznikWalidacja8 !== 0 ? 'bg-gray-500' : 'bg-electricBlue'} text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
                                        {licznikWalidacja8 !== 0 ? 'THE DATA HAS BEEN APPROVED' : 'CONFIRM DATA'}
                                    </Button>
                                    <Button onClick={handleRandomClick}
                                            className={`mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200`}>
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
                            <Card
                                className="mb-3 bg-coolGray dark:bg-midnightBlue w-full lg:w-1/4 lg:mr-4 shadow-custom-light hover:shadow-custom-dark transition-shadow duration-200 rounded-custom-lg">
                                <CardHeader
                                    className={`tytulKarta ${
                                        ileWynikow !== 8
                                            ? "bg-red-500 text-white animate-pulse"
                                            : "bg-electricBlue text-alabasterWhite"
                                    } rounded-t-custom-lg`}>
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
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            processor price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaProcesor]}
                                            min={MINCenaProcesor}
                                            max={MAXCenaProcesor}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaProcesor(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaProcesor} zł</p>
                                    </div>

                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            graphics card price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaKartaGraficzna]}
                                            min={MINCenaKartaGraficzna}
                                            max={MAXCenaKartaGraficzna}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaKartaGraficzna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaKartaGraficzna} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            motherboard price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaPlytaGlowna]}
                                            min={MINCenaPlytaGlowna}
                                            max={MAXCenaPlytaGlowna}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaPlytaGlowna(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaPlytaGlowna} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            RAM price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaPamiecRam]}
                                            min={MINCenaPamiecRam}
                                            max={MAXCenaPamiecRam}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaPamiecRam(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaPamiecRam} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            power supply price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaZasilacz]}
                                            min={MINCenaZasilacz}
                                            max={MAXCenaZasilacz}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaZasilacz(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaZasilacz} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            SSD price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaDyskSSD]}
                                            min={MINCenaDyskSSD}
                                            max={MAXCenaDyskSSD}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaDyskSSD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaDyskSSD} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            HDD price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaDyskHDD]}
                                            min={MINCenaDyskHDD}
                                            max={MAXCenaDyskHDD}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaDyskHDD(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaDyskHDD} zł</p>
                                    </div>
                                    <div className="mt-4">
                                        <Label className="text-midnightBlue dark:text-alabasterWhite">Select the maximum
                                            case price</Label>
                                        <Slider
                                            defaultValue={[DaneCenaObudowa]}
                                            min={MINCenaObudowa}
                                            max={MAXCenaObudowa}
                                            step={1}
                                            onValueChange={(e) => setDaneCenaObudowa(e[0])}
                                            className="my-2 text-electricBlue dark:text-electricBlue/90"
                                        />
                                        <p className="text-midnightBlue dark:text-alabasterWhite">{DaneCenaObudowa} zł</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                        <div className="flex-1 p-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {listaProcesor(tablicaTOPProcesor, DaneCenaProcesor)}
                                {listaKartaGraficzna(tablicaTOPKartaGraficzna, DaneCenaKartaGraficzna)}
                                {listaPlytaGlowna(tablicaTOPPlytaGlowna, tablicaTOPProcesor, DaneCenaPlytaGlowna, DaneCenaProcesor)}
                                {listaPamiecRam(tablicaTOPPamiecRam, tablicaTOPPlytaGlowna, DaneCenaPamiecRam, tablicaTOPProcesor, DaneCenaPlytaGlowna, DaneCenaProcesor)}
                                {listaZasilacze(tablicaTOPZasilacz, tablicaTOPKartaGraficzna, DaneCenaZasilacz, DaneCenaKartaGraficzna)}
                                {listaDyskiSSD(tablicaTOPDyskSSD, DaneCenaDyskSSD)}
                                {listaDyskiHDD(tablicaTOPDyskHDD, DaneCenaDyskHDD)}
                                {listaObudowa(tablicaTOPObudowa, tablicaTOPPlytaGlowna, DaneCenaObudowa, tablicaTOPProcesor, DaneCenaPlytaGlowna, DaneCenaProcesor)}
                            </div>
                        </div>
                    </div>
                )}
                <div className="text-center mt-4">
                    <Button
                        onClick={() => window.location.reload()}
                        className="bg-electricBlue text-white px-4 py-2 rounded-lg shadow-custom-light hover:shadow-custom-dark transition duration-200"
                    >
                        CONFIGURE AGAIN
                    </Button>
                </div>
            </div>
        </div>
    )
}


export default Obliczenia;

