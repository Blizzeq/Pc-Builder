import { useState, useEffect } from 'react';
import { GraphicsCard } from "@/types";
import { arrayKartyGraficzne } from "@/utils/arrays";

export const useGraphicsCardCalculations = () => {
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

    return {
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
    };
};