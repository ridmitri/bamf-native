import { faker } from "@faker-js/faker";
import { QuizEntity } from "@/types";
import clone from "@ungap/structured-clone";

export const createQuizEntity = (
  entity: Partial<QuizEntity> = {}
): QuizEntity => {
  const id = faker.string.nanoid(5);
  const item: QuizEntity = {
    id,
    checkId: entity.id || id,
    question: faker.company.buzzPhrase(),
    options: [
      faker.company.buzzNoun(),
      faker.company.buzzNoun(),
      faker.company.buzzNoun(),
      faker.company.buzzNoun(),
    ],
    correct: faker.number.int({ min: 0, max: 3 }),
    ...entity,
  };

  return clone(item);
};

export const createQuizEntityList = (
  entityList: Partial<QuizEntity>[] | number = []
) => {
  if (typeof entityList === "number") {
    return Array.from({ length: entityList }).map(() => createQuizEntity());
  }
  return entityList.map(createQuizEntity);
};
