import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/custom/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { Adjudicacao } from "@/types/types";
import { FilePen } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function AdjucacaoPreviewer({ data, title }: { data: Adjudicacao, title: string }) {
    const [show, setShow] = useState<boolean>(false);
    return (
        <div className="mb-4">
            <Alert className="bg-[#e3e16a] z-10 text-secondary">
                <FilePen className="h-4 w-4 stroke-secondary" />
                <AlertTitle>Concurso Adjudicado</AlertTitle>
                <AlertDescription>
                    Este concurso foi adjudicado.{" "}
                    <Button
                        onClick={() => setShow(prev => !prev)}
                        variant="ghost"
                        className="underline p-0 hover:bg-transparent hover:text-muted"
                    >
                        Ver detalhes da adjudicação
                    </Button>
                </AlertDescription>
            </Alert>
            <AnimatePresence>
                {show && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, translateY: - 100 }}
                        animate={{ opacity: 1, height: "auto", translateY: 0 }}
                        exit={{ opacity: 0, height: 0, translateY: - 100 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Detalhes da Adjudicação:</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableHead colSpan={2} className="text-center text-lg ">
                                                {title}
                                            </TableHead>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Empresa</TableCell>
                                            <TableCell>{data.empresaAdjudicada}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Data</TableCell>
                                            <TableCell>{data.dataAdjudicacao as string}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Valor da proposta</TableCell>
                                            <TableCell>{data.valorPropostaAdjudicado} {data.moedaAdjudicado}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Motivo</TableCell>
                                            <TableCell>{data.motivoAdjudicacao}</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default AdjucacaoPreviewer;
