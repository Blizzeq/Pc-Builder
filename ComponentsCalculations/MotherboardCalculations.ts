import { useState, useEffect } from 'react';
import { Motherboard } from "@/types";
import { arrayPlytyGlowne } from "@/utils/arrays";

export const useMotherboardCalculations = () => {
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

    return {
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
    };
};