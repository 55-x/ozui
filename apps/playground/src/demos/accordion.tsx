import { Accordion, AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function AccordionDemo() {
  return <Accordion className="max-w-xl" defaultValue={["one"]} multiple><AccordionItem value="one"><AccordionHeader><AccordionTrigger>Is it accessible?</AccordionTrigger></AccordionHeader><AccordionContent>Yes. It follows the WAI-ARIA accordion pattern and supports keyboard navigation.</AccordionContent></AccordionItem><AccordionItem value="two"><AccordionHeader><AccordionTrigger>Can I customize it?</AccordionTrigger></AccordionHeader><AccordionContent>Each part accepts className and can be composed with other components.</AccordionContent></AccordionItem></Accordion>;
}
