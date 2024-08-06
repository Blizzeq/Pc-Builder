import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';

const SpecCard = ({ title, details }) => (
    <div className="w-full h-auto mt-4 KartaWynik">
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-200 rounded-lg font-semibold h-full flex flex-col">
            <CardHeader className="bg-gray-100 p-4 rounded-t-lg">
                <CardTitle className="text-lg font-semibold text-gray-800">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <div className="space-y-2">
                    {details.map((detail, index) => (
                        <p key={index} className="text-gray-700">{detail}</p>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
);

export default SpecCard;
