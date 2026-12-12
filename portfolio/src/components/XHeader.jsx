import React from "react";
import { motion } from "framer-motion";
import { AiFillHome, AiOutlineInfoCircle } from "react-icons/ai";
import { BsFolderFill, BsPersonFill, BsPlusCircleFill } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import LangToggle from "./LangToggle";
import ThemePicker from "./ThemePicker";

const XHeader = () => {
  const {pathname} = useLocation()

  return (
    <header className="sm:hidden z-50 fixed w-full">
      <nav className="text-ink-50 bg-ink-900 p-2">
        <ul className="flex justify-center items-center gap-4">
          <motion.li
            initial={{}}
            transition={{ type: "spring", duration: 0.3 }}
            whileHover={{ scale: 1.1 }}
            className="my-3 p-1"
          >
            <Link to="/">
              <AiFillHome
                className={`text-3xl hover:text-accent-400 ${
                  pathname === "/" ? "text-ink-50" : "text-ink-500 opacity-50"
                }`}
              />
            </Link>
          </motion.li>
          <motion.li
            transition={{ type: "spring", duration: 0.3 }}
            className="my-3 p-1"
            
            whileHover={{ scale: 1.1 }}
          >
            <Link to="/more">
              <BsPlusCircleFill
                className={`text-3xl hover:text-accent-400 ${
                  pathname === "/more"
                    ? `text-ink-50`
                    : "text-ink-500 opacity-50"
                }`}
              />
            </Link>
          </motion.li>
          <motion.li
            transition={{ type: "spring", duration: 0.3 }}
            className="my-3 p-1"
            whileHover={{ scale: 1.1 }}
          >
            <Link to="/profile">
              <BsPersonFill
                className={`text-3xl hover:text-accent-400 ${
                  pathname === "/profile"
                    ? "text-ink-50"
                    : "text-ink-500 opacity-50"
                }`}
              />
            </Link>
          </motion.li>
          <motion.li
            transition={{ type: "spring", duration: 0.3 }}
            className="my-3 p-1"
            whileHover={{ scale: 1.1 }}
          >
            <Link to="/projects">
              <BsFolderFill
                className={`text-3xl hover:text-accent-400 ${
                  pathname === "/projects"
                    ? "text-ink-50"
                    : "text-ink-500 opacity-50"
                }`}
              />
            </Link>
          </motion.li>
          <motion.li
            transition={{ type: "spring", duration: 0.3 }}
            className="my-3 p-1"
            whileHover={{ scale: 1.1 }}
          >
            <Link to="/contact">
              <AiOutlineInfoCircle
                className={`text-3xl hover:text-accent-400 ${
                  pathname === "/contact"
                    ? `text-ink-50`
                    : "text-ink-500 opacity-50"
                }`}
              />
            </Link>
          </motion.li>
          <li className="ml-2">
            <LangToggle className="p-0.5 rounded-[3px] bg-ink-800 scale-90" />
          </li>
          <li>
            <ThemePicker placement="bottom" size="h-10 w-10" />
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default XHeader;
