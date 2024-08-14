import data from "@/data.json";
import { QuizEntity } from "@/types";
import { clone } from "remeda";

const getInitialData = () => clone(data) as QuizEntity[];

export default getInitialData;
