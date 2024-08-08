import { useState, useEffect } from 'react';
import { SSD } from "@/types";
import { arrayDyskiSSD } from "@/utils/arrays";

export const useSSDCalculations = () => {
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

    return {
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
    };
};