import "dotenv/config";
import bcrypt from "bcrypt";
import crypto from "crypto";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import { UserModel } from "../modules/auth/user.model.js";
import { HouseholdModel } from "../modules/household/household.model.js";
import { RecipeModel } from "../modules/recipe/recipe.model.js";
import { InventoryModel } from "../modules/inventory/inventory.model.js";
import { MealPlanModel } from "../modules/meal-plan/mealPlan.model.js";
import { InventoryCategory } from "@recipe-planner/shared";

type DemoRecipe = {
  id: string;
  title: string;
  description: string;
  ingredients: Array<{ id: string; name: string; amount: number; unit: string }>;
  instructions: Array<{ step: number; text: string }>;
  imageUrl: string;
  servings: number;
  prepTime: number;
  cookTime: number;
  dietaryTags: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  sourceUrl?: string;
  shareId?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

type DemoInventoryItem = {
  id: string;
  userId: string;
  householdId: string;
  name: string;
  amount: number;
  unit: string;
  expiryDate: string;
  category: InventoryCategory;
};

type DemoMealPlan = {
  id: string;
  userId: string;
  householdId: string;
  startDate: string;
  endDate: string;
  days: Array<{
    date: string;
    dayOfWeek: string;
    slots: Array<{
      id: string;
      recipeId: string;
      mealType: "breakfast" | "lunch" | "dinner" | "snack";
      servings: number;
      isCooked: boolean;
    }>;
  }>;
};

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/recipe-planner";
const shouldReset = !process.argv.includes("--no-reset");
const demoPassword = "Demo@1234";

const DEMO_IDS = {
  users: {
    anna: "11111111-1111-4111-8111-111111111111",
    marcus: "22222222-2222-4222-8222-222222222222",
  },
  household: "33333333-3333-4333-8333-333333333333",
  recipes: {
    oats: "44444444-4444-4444-8444-444444444444",
    parfait: "55555555-5555-4555-8555-555555555555",
    pasta: "66666666-6666-4666-8666-666666666666",
    rice: "77777777-7777-4777-8777-777777777777",
    salad: "88888888-8888-4888-8888-888888888888",
    salmon: "99999999-9999-4999-8999-999999999999",
    soup: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  },
  inventory: {
    eggs: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    yogurt: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    oats: "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    chicken: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    pesto: "f1111111-1111-4111-8111-111111111112",
    pasta: "f2222222-2222-4222-8222-222222222223",
    rice: "f3333333-3333-4333-8333-333333333334",
    tomatoes: "f4444444-4444-4444-8444-444444444445",
    spinach: "f5555555-5555-4555-8555-555555555556",
    salmon: "f6666666-6666-4666-8666-666666666667",
    chickpeas: "f7777777-7777-4777-8777-777777777778",
    oliveOil: "f8888888-8888-4888-8888-888888888889",
  },
  mealPlan: "12345678-1234-4123-8123-123456789abc",
} as const;

const toLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const startOfWeek = (date: Date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay());
  return d;
};

const offsetDate = (base: Date, days: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
};

const hashInviteCode = (inviteCode: string) =>
  crypto.createHash("sha256").update(inviteCode).digest("hex");

const makeIngredient = (name: string, amount: number, unit: string) => ({
  id: uuidv4(),
  name,
  amount,
  unit,
});

const now = new Date();
const weekStart = startOfWeek(now);
const weekEnd = offsetDate(weekStart, 6);
const createdAt = new Date().toISOString();

const mealPlanSlots = {
  breakfast: "breakfast" as const,
  lunch: "lunch" as const,
  dinner: "dinner" as const,
  snack: "snack" as const,
};

const demoUsers = [
  {
    _id: DEMO_IDS.users.anna,
    email: "anna@recipeplanner.demo",
    firstName: "Anna",
    lastName: "Patel",
    role: "admin" as const,
    passwordHash: "",
    tokenVersion: 0,
    refreshTokens: [],
    failedLoginAttempts: 0,
    emailVerified: true,
  },
  {
    _id: DEMO_IDS.users.marcus,
    email: "marcus@recipeplanner.demo",
    firstName: "Marcus",
    lastName: "Lopez",
    role: "user" as const,
    passwordHash: "",
    tokenVersion: 0,
    refreshTokens: [],
    failedLoginAttempts: 0,
    emailVerified: true,
  },
];

const demoHousehold = {
  _id: DEMO_IDS.household,
  name: "The Monday Market",
  adminId: DEMO_IDS.users.anna,
  memberIds: [DEMO_IDS.users.anna, DEMO_IDS.users.marcus],
  inviteCode: "DEMOJOIN01",
  inviteCodeHash: hashInviteCode("DEMOJOIN01"),
};

const demoRecipes: DemoRecipe[] = [
  {
    id: DEMO_IDS.recipes.oats,
    title: "Sunrise Overnight Oats",
    description:
      "Creamy oats with berries and chia seeds for an easy high-fiber breakfast.",
    ingredients: [
      makeIngredient("rolled oats", 1, "cup"),
      makeIngredient("milk", 1.5, "cup"),
      makeIngredient("greek yogurt", 0.5, "cup"),
      makeIngredient("chia seeds", 2, "tbsp"),
      makeIngredient("mixed berries", 1, "cup"),
      makeIngredient("honey", 1, "tbsp"),
    ],
    instructions: [
      { step: 1, text: "Combine oats, milk, yogurt, chia seeds, and honey." },
      { step: 2, text: "Chill overnight in the refrigerator." },
      { step: 3, text: "Top with berries before serving." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=1200&q=80",
    servings: 2,
    prepTime: 10,
    cookTime: 0,
    dietaryTags: ["vegetarian"],
    nutrition: {
      calories: 380,
      protein: 14,
      carbs: 48,
      fat: 12,
      fiber: 10,
    },
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.parfait,
    title: "Berry Yogurt Parfait",
    description:
      "Layered yogurt, berries, and granola for a quick snack or light breakfast.",
    ingredients: [
      makeIngredient("greek yogurt", 1, "cup"),
      makeIngredient("mixed berries", 1, "cup"),
      makeIngredient("granola", 0.5, "cup"),
      makeIngredient("honey", 1, "tsp"),
    ],
    instructions: [
      { step: 1, text: "Spoon yogurt into a glass or bowl." },
      { step: 2, text: "Layer berries and granola." },
      { step: 3, text: "Drizzle with honey and serve." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
    servings: 1,
    prepTime: 5,
    cookTime: 0,
    dietaryTags: ["vegetarian"],
    nutrition: {
      calories: 260,
      protein: 16,
      carbs: 28,
      fat: 8,
      fiber: 4,
    },
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.pasta,
    title: "Chicken Pesto Pasta",
    description:
      "Protein-rich pasta with chicken, basil pesto, and cherry tomatoes.",
    ingredients: [
      makeIngredient("pasta", 2, "cup"),
      makeIngredient("chicken breast", 300, "g"),
      makeIngredient("pesto", 0.5, "cup"),
      makeIngredient("cherry tomatoes", 1, "cup"),
      makeIngredient("spinach", 2, "cup"),
      makeIngredient("parmesan cheese", 0.25, "cup"),
    ],
    instructions: [
      { step: 1, text: "Cook pasta until al dente." },
      { step: 2, text: "Sauté chicken and tomatoes until done." },
      { step: 3, text: "Toss everything with pesto and spinach." },
      { step: 4, text: "Finish with parmesan and serve warm." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
    servings: 4,
    prepTime: 15,
    cookTime: 20,
    dietaryTags: [],
    nutrition: {
      calories: 640,
      protein: 38,
      carbs: 58,
      fat: 28,
      fiber: 4,
    },
    sourceUrl: "https://example.com/chicken-pesto-pasta",
    shareId: "pasta-demo",
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.rice,
    title: "Veggie Fried Rice",
    description:
      "A colorful rice skillet with vegetables, egg, and sesame notes.",
    ingredients: [
      makeIngredient("rice", 2, "cup"),
      makeIngredient("eggs", 2, "pcs"),
      makeIngredient("carrots", 1, "cup"),
      makeIngredient("peas", 1, "cup"),
      makeIngredient("soy sauce", 2, "tbsp"),
      makeIngredient("sesame oil", 1, "tbsp"),
    ],
    instructions: [
      { step: 1, text: "Cook rice and let it cool slightly." },
      { step: 2, text: "Scramble the eggs and set aside." },
      { step: 3, text: "Stir-fry vegetables, rice, and sauce together." },
      { step: 4, text: "Fold eggs back in and serve hot." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=80",
    servings: 4,
    prepTime: 15,
    cookTime: 15,
    dietaryTags: ["vegetarian", "dairy-free"],
    nutrition: {
      calories: 510,
      protein: 13,
      carbs: 72,
      fat: 17,
      fiber: 6,
    },
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.salad,
    title: "Mediterranean Chickpea Salad",
    description:
      "Bright chickpeas, cucumber, tomato, and feta with a lemon dressing.",
    ingredients: [
      makeIngredient("chickpeas", 2, "cup"),
      makeIngredient("cucumber", 1, "pcs"),
      makeIngredient("tomato", 2, "pcs"),
      makeIngredient("feta cheese", 0.5, "cup"),
      makeIngredient("olive oil", 2, "tbsp"),
      makeIngredient("lemon juice", 2, "tbsp"),
    ],
    instructions: [
      { step: 1, text: "Rinse and drain the chickpeas." },
      { step: 2, text: "Chop the vegetables and add to a bowl." },
      { step: 3, text: "Whisk oil and lemon juice into a dressing." },
      { step: 4, text: "Toss everything together and top with feta." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    servings: 3,
    prepTime: 15,
    cookTime: 0,
    dietaryTags: ["vegetarian", "gluten-free"],
    nutrition: {
      calories: 430,
      protein: 17,
      carbs: 52,
      fat: 16,
      fiber: 14,
    },
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.salmon,
    title: "Sheet Pan Salmon & Veggies",
    description:
      "Salmon baked with broccoli and carrots for a quick balanced dinner.",
    ingredients: [
      makeIngredient("salmon", 2, "pcs"),
      makeIngredient("broccoli", 2, "cup"),
      makeIngredient("carrots", 1, "cup"),
      makeIngredient("olive oil", 1, "tbsp"),
      makeIngredient("lemon", 1, "pcs"),
      makeIngredient("garlic", 2, "clove"),
    ],
    instructions: [
      { step: 1, text: "Preheat the oven and line a sheet pan." },
      { step: 2, text: "Arrange salmon and vegetables on the tray." },
      { step: 3, text: "Season, drizzle with oil, and bake until tender." },
      { step: 4, text: "Serve with lemon wedges." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
    servings: 2,
    prepTime: 10,
    cookTime: 20,
    dietaryTags: ["gluten-free", "dairy-free", "paleo"],
    nutrition: {
      calories: 590,
      protein: 41,
      carbs: 28,
      fat: 31,
      fiber: 8,
    },
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: DEMO_IDS.recipes.soup,
    title: "Tomato Basil Soup",
    description:
      "Comforting tomato soup with basil and a creamy texture for lunch or dinner.",
    ingredients: [
      makeIngredient("tomatoes", 6, "pcs"),
      makeIngredient("onion", 1, "pcs"),
      makeIngredient("garlic", 3, "clove"),
      makeIngredient("vegetable broth", 3, "cup"),
      makeIngredient("basil", 0.5, "cup"),
      makeIngredient("cream", 0.5, "cup"),
    ],
    instructions: [
      { step: 1, text: "Sauté onion and garlic in a pot." },
      { step: 2, text: "Add tomatoes and broth, then simmer." },
      { step: 3, text: "Blend until smooth and stir in basil and cream." },
      { step: 4, text: "Serve hot with bread or croutons." },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    servings: 4,
    prepTime: 10,
    cookTime: 25,
    dietaryTags: ["vegetarian"],
    nutrition: {
      calories: 220,
      protein: 6,
      carbs: 30,
      fat: 8,
      fiber: 5,
    },
    shareId: "soup-demo",
    createdBy: DEMO_IDS.users.anna,
    createdAt,
    updatedAt: createdAt,
  },
];

const demoInventory: DemoInventoryItem[] = [
  {
    id: DEMO_IDS.inventory.eggs,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Eggs",
    amount: 12,
    unit: "pcs",
    expiryDate: toLocalDate(offsetDate(now, 4)),
    category: InventoryCategory.Dairy,
  },
  {
    id: DEMO_IDS.inventory.yogurt,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Greek yogurt",
    amount: 2,
    unit: "cup",
    expiryDate: toLocalDate(offsetDate(now, 2)),
    category: InventoryCategory.Dairy,
  },
  {
    id: DEMO_IDS.inventory.oats,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Rolled oats",
    amount: 1,
    unit: "bag",
    expiryDate: toLocalDate(offsetDate(now, 60)),
    category: InventoryCategory.Pantry,
  },
  {
    id: DEMO_IDS.inventory.chicken,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Chicken breast",
    amount: 1.5,
    unit: "kg",
    expiryDate: toLocalDate(offsetDate(now, 5)),
    category: InventoryCategory.Meat,
  },
  {
    id: DEMO_IDS.inventory.pesto,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Basil pesto",
    amount: 1,
    unit: "bottle",
    expiryDate: toLocalDate(offsetDate(now, 30)),
    category: InventoryCategory.Pantry,
  },
  {
    id: DEMO_IDS.inventory.pasta,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Pasta",
    amount: 2,
    unit: "box",
    expiryDate: toLocalDate(offsetDate(now, 120)),
    category: InventoryCategory.Pantry,
  },
  {
    id: DEMO_IDS.inventory.rice,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Rice",
    amount: 3,
    unit: "cup",
    expiryDate: toLocalDate(offsetDate(now, 180)),
    category: InventoryCategory.Pantry,
  },
  {
    id: DEMO_IDS.inventory.tomatoes,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Tomatoes",
    amount: 6,
    unit: "pcs",
    expiryDate: toLocalDate(offsetDate(now, 3)),
    category: InventoryCategory.Produce,
  },
  {
    id: DEMO_IDS.inventory.spinach,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Spinach",
    amount: 2,
    unit: "bunch",
    expiryDate: toLocalDate(offsetDate(now, 2)),
    category: InventoryCategory.Produce,
  },
  {
    id: DEMO_IDS.inventory.salmon,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Salmon fillet",
    amount: 2,
    unit: "pcs",
    expiryDate: toLocalDate(offsetDate(now, 4)),
    category: InventoryCategory.Meat,
  },
  {
    id: DEMO_IDS.inventory.chickpeas,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Chickpeas",
    amount: 4,
    unit: "can",
    expiryDate: toLocalDate(offsetDate(now, 90)),
    category: InventoryCategory.Pantry,
  },
  {
    id: DEMO_IDS.inventory.oliveOil,
    userId: DEMO_IDS.users.anna,
    householdId: DEMO_IDS.household,
    name: "Olive oil",
    amount: 1,
    unit: "bottle",
    expiryDate: toLocalDate(offsetDate(now, 365)),
    category: InventoryCategory.Pantry,
  },
];

const demoMealPlan: DemoMealPlan = {
  id: DEMO_IDS.mealPlan,
  userId: DEMO_IDS.users.anna,
  householdId: DEMO_IDS.household,
  startDate: toLocalDate(weekStart),
  endDate: toLocalDate(weekEnd),
  days: Array.from({ length: 7 }, (_, index) => {
    const day = offsetDate(weekStart, index);
    const date = toLocalDate(day);
    const dayOfWeek = day.toLocaleDateString("en-US", { weekday: "long" });

    const slots: DemoMealPlan["days"][number]["slots"] = [];

    if (index === 0) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.oats,
          mealType: mealPlanSlots.breakfast,
          servings: 2,
          isCooked: true,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.soup,
          mealType: mealPlanSlots.dinner,
          servings: 4,
          isCooked: false,
        },
      );
    }

    if (index === 1) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.parfait,
          mealType: mealPlanSlots.breakfast,
          servings: 1,
          isCooked: true,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.pasta,
          mealType: mealPlanSlots.lunch,
          servings: 4,
          isCooked: false,
        },
      );
    }

    if (index === 2) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.oats,
          mealType: mealPlanSlots.breakfast,
          servings: 2,
          isCooked: false,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.salmon,
          mealType: mealPlanSlots.dinner,
          servings: 2,
          isCooked: false,
        },
      );
    }

    if (index === 3) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.salad,
          mealType: mealPlanSlots.lunch,
          servings: 3,
          isCooked: true,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.rice,
          mealType: mealPlanSlots.dinner,
          servings: 4,
          isCooked: false,
        },
      );
    }

    if (index === 4) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.parfait,
          mealType: mealPlanSlots.snack,
          servings: 1,
          isCooked: true,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.pasta,
          mealType: mealPlanSlots.lunch,
          servings: 4,
          isCooked: false,
        },
      );
    }

    if (index === 5) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.oats,
          mealType: mealPlanSlots.breakfast,
          servings: 2,
          isCooked: false,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.rice,
          mealType: mealPlanSlots.dinner,
          servings: 4,
          isCooked: false,
        },
      );
    }

    if (index === 6) {
      slots.push(
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.parfait,
          mealType: mealPlanSlots.breakfast,
          servings: 1,
          isCooked: true,
        },
        {
          id: uuidv4(),
          recipeId: DEMO_IDS.recipes.soup,
          mealType: mealPlanSlots.dinner,
          servings: 4,
          isCooked: false,
        },
      );
    }

    return {
      date,
      dayOfWeek,
      slots,
    };
  }),
};

const resetCollections = async () => {
  await Promise.all([
    UserModel.deleteMany({}),
    HouseholdModel.deleteMany({}),
    RecipeModel.deleteMany({}),
    InventoryModel.deleteMany({}),
    MealPlanModel.deleteMany({}),
  ]);
};

const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.log(
      `No MONGO_URI found in the environment. Using default local database: ${mongoUri}`,
    );
  }

  await mongoose.connect(mongoUri);

  if (shouldReset) {
    console.log("Resetting collections for a clean demo seed...");
    await resetCollections();
  }

  const passwordHash = await bcrypt.hash(demoPassword, 12);

  const usersToInsert = demoUsers.map((user) => ({
    ...user,
    passwordHash,
  }));
  const recipesToInsert = demoRecipes.map(({ id, ...recipe }) => ({
    ...recipe,
    _id: id,
  }));
  const inventoryToInsert = demoInventory.map(({ id, ...item }) => ({
    ...item,
    _id: id,
  }));
  const mealPlanToInsert = {
    ...demoMealPlan,
    _id: demoMealPlan.id,
  };

  await UserModel.insertMany(usersToInsert);
  await HouseholdModel.create(demoHousehold);
  await RecipeModel.insertMany(recipesToInsert);
  await InventoryModel.insertMany(inventoryToInsert);
  await MealPlanModel.create(mealPlanToInsert);

  const sharedRecipeUrl = `http://localhost:5173/recipes/share/${demoRecipes.find((recipe) => recipe.shareId)?.shareId}`;

  console.log("\nDemo seed completed successfully.\n");
  console.log("Login credentials:");
  console.log(`- Anna Patel: anna@recipeplanner.demo / ${demoPassword}`);
  console.log(`- Marcus Lopez: marcus@recipeplanner.demo / ${demoPassword}`);
  console.log(`Household invite code: ${demoHousehold.inviteCode}`);
  console.log(`Shared recipe URL: ${sharedRecipeUrl}`);
  console.log(`Meal plan range: ${demoMealPlan.startDate} -> ${demoMealPlan.endDate}`);
  console.log(`Recipes seeded: ${demoRecipes.length}`);
  console.log(`Inventory items seeded: ${demoInventory.length}`);
  console.log(`Meal plan days seeded: ${demoMealPlan.days.length}`);

  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error("Demo seed failed:", error);
  await mongoose.disconnect().catch(() => {});
  process.exitCode = 1;
});