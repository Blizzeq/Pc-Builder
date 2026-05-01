import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

const SpecCard = ({ title, details }) => (
    <div className="w-full h-auto mt-4 KartaWynik">
        <Card className="shadow-custom-light hover:shadow-custom-dark transition-shadow duration-200 rounded-custom-lg font-semibold h-full flex flex-col bg-card text-card-foreground">
            <CardHeader className="bg-secondary p-4 rounded-t-custom-lg">
                <CardTitle className="text-lg font-montserrat text-foreground">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <div className="space-y-2">
                    {details.map((detail, index) => (
                        <p key={index} className="text-foreground">
                            {detail}
                        </p>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
);

export default SpecCard;
