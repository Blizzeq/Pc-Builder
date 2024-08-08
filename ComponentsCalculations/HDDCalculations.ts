import { useState, useEffect } from 'react';
import { HDD } from "@/types";
import { arrayDyskiHDD } from "@/utils/arrays";

export const useHDDCalculations = () => {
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

    return {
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
    };
};