"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IoCart, IoCheckmark, IoChevronBack } from "react-icons/io5";
import PhoneStage from "@/components/demos/PhoneStage";
import { useDemo } from "@/components/demos/useDemo";

// Products and prices from the real store
const products = [
  { name: "Victorinox Swiss", price: "₹44,910", image: "victorinox" },
  { name: "Tsar Bomba", price: "₹1,29,274", image: "tsar-bomba" },
  { name: "JBW Heist", price: "₹1,00,404", image: "jbw" },
  { name: "IK Colouring", price: "₹11,915", image: "ik-colouring" },
];
const order = [1, 3, 0, 2];

const spring = { type: "spring", bounce: 0, duration: 0.5 };
const CARD = { width: 173, height: 226 };
const place = (index) => ({
  left: 16 + (index % 2) * (CARD.width + 12),
  top: 132 + Math.floor(index / 2) * (CARD.height + 12),
});

// Open a watch, add it to the cart, go back to the list
const script = async ({ wait, set, tap, round }) => {
  const pick = order[round % order.length];
  await wait(1300);
  await tap(`product-${pick}`);
  set({ open: pick, front: pick, added: false });
  await wait(1500);
  await tap("add");
  set((now) => ({ added: true, cart: now.cart + 1 }));
  await wait(2000);
  await tap("back");
  set({ open: null });
  await wait(700);
};

export default function DukanDemo() {
  const demo = useDemo({
    initial: { open: null, front: null, added: false, cart: 0 },
    poster: { open: 1, front: 1, added: true, cart: 1 },
    script,
  });
  const { state, touch } = demo;
  const pressed = (name) => touch?.name === name;

  return (
    <PhoneStage
      demo={demo}
      name="Dukan"
      label="Animated demo of Dukan: a watch is opened from the product list and added to the cart"
      ground="linear-gradient(180deg, #E9786F 0%, #B8463F 100%)"
    >
      <p className="absolute left-5 top-[72px] text-[32px] font-bold tracking-[-0.02em]">
        Latest products
      </p>

      {products.map((product, index) => {
        const open = state.open === index;
        const rest = place(index);
        return (
          <motion.div
            key={product.name}
            data-tap={`product-${index}`}
            className="absolute overflow-hidden bg-white"
            style={{ zIndex: state.front === index ? 10 : 1 }}
            initial={false}
            animate={
              open
                ? { left: 0, top: 0, width: 390, height: 844, borderRadius: 54 }
                : {
                    ...rest,
                    ...CARD,
                    borderRadius: 22,
                    scale: pressed(`product-${index}`) ? 0.96 : 1,
                  }
            }
            transition={spring}
          >
            <motion.img
              src={`/projects/dukan/${product.image}.jpg`}
              alt=""
              className="absolute left-1/2 max-w-none -translate-x-1/2"
              initial={false}
              animate={
                open ? { top: 64, width: 290 } : { top: 8, width: 142 }
              }
              transition={spring}
              style={{ x: "-50%" }}
            />
            <motion.div
              className="absolute inset-x-3.5 bottom-4 flex flex-col gap-1"
              initial={false}
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.15, delay: open ? 0 : 0.2 }}
            >
              <span className="truncate text-[15px] font-medium">
                {product.name}
              </span>
              <span className="text-[17px] font-bold">{product.price}</span>
            </motion.div>
            <motion.div
              className="absolute left-5 top-[362px] flex w-[350px] flex-col gap-1"
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: open ? 0.3 : 0.1, delay: open ? 0.12 : 0 }}
            >
              <span className="text-[27px] font-bold tracking-[-0.02em]">
                {product.name}
              </span>
              <span className="text-[21px] font-semibold text-[#5E5E63]">
                {product.price}
              </span>
              <motion.span
                data-tap={open ? "add" : undefined}
                className="relative mt-3.5 flex h-[52px] items-center justify-center overflow-hidden rounded-full bg-[#F87171] text-[17px] font-semibold text-[#2A0808]"
                initial={false}
                animate={{ scale: open && pressed("add") ? 0.96 : 1 }}
                transition={{ duration: 0.12 }}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={state.added && open ? "added" : "add"}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                  >
                    {state.added && open ? (
                      <>
                        <IoCheckmark className="text-[21px]" /> Added
                      </>
                    ) : (
                      "Add to cart"
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </motion.div>
          </motion.div>
        );
      })}

      <motion.span
        data-tap="back"
        className="absolute left-4 top-[64px] z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#EDEDF2] pr-0.5 text-[23px]"
        initial={false}
        animate={{
          opacity: state.open === null ? 0 : 1,
          scale: pressed("back") ? 0.9 : 1,
        }}
        transition={{ duration: 0.18 }}
      >
        <IoChevronBack />
      </motion.span>
      <span className="absolute right-4 top-[64px] z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#EDEDF2] text-[21px]">
        <IoCart />
        <AnimatePresence>
          {state.cart ? (
            <motion.span
              key={state.cart}
              className="absolute -right-1 -top-1 flex h-[21px] min-w-[21px] items-center justify-center rounded-full bg-[#D92D20] px-1.5 text-[12px] font-bold text-white"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
            >
              {state.cart}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </PhoneStage>
  );
}
