import { useState, useEffect } from 'react';
import { Processor } from "@/types";
import { arrayProcesory } from "@/utils/arrays";

export const useProcessorCalculations = () => {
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

    return {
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
    };
};