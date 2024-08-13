import data from "@/data.json";
import { Entity } from "@/types";
import { clone } from "remeda";

const getInitialData = () => clone(data) as Entity[];

export default getInitialData;
