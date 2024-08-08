import { useState, useEffect } from 'react';
import { Case } from "@/types";
import { arrayObudowy } from "@/utils/arrays";

export const useCaseCalculations = () => {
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

    return {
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
    };
};