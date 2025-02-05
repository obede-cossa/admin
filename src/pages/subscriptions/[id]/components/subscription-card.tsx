import { format, parseISO } from "date-fns"
import { CalendarIcon, CreditCard, DollarSign, Phone, AlertCircle } from "lucide-react"
// import { Button } from "@/components/custom/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Subscription } from "@/services/subscriptions/get-subscription-id"

export function SubscriptionCard({ subscription }: { subscription: Subscription | null }) {
    const formatDate = (dateString: string) => format(parseISO(dateString), "dd MMM, yyyy")
    console.log(subscription)

    if(!subscription) return <></>;

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    Detalhes da Subscrição
                    <Badge variant={subscription.is_active ? "default" : "secondary"}>
                        {subscription.is_active ? "Ativo" : "Inativo"}
                    </Badge>
                </CardTitle>
                <CardDescription>Plano: {subscription.plan}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Data de Início</span>
                    </div>
                    <span className="font-medium">{formatDate(subscription.start_date)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Data de Término</span>
                    </div>
                    <span className="font-medium">{formatDate(subscription.end_date)}</span>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="latest-payment">
                        <AccordionTrigger>Último Pagamento</AccordionTrigger>
                        <AccordionContent>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">Data de Pagamento</span>
                                    </div>
                                    <span className="font-medium">{formatDate(subscription.latest_payment.payment_date)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">Montante</span>
                                    </div>
                                    <span className="font-medium">{subscription.latest_payment.amount}MZN</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <Phone className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">Número de Telefone</span>
                                    </div>
                                    <span className="font-medium">{subscription.latest_payment.phone_number}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">Método de Pagamento</span>
                                    </div>
                                    <span className="font-medium">{subscription.latest_payment.payment_method}</span>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
            <CardFooter className="flex justify-between">
                {subscription.can_free_trial && (
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <AlertCircle className="h-4 w-4" />
                        <span>Teste gratuito disponível</span>
                    </div>
                )}
                {/* <Button variant="outline">Gerir Subscrição</Button> */}
            </CardFooter>
        </Card>
    )
}
