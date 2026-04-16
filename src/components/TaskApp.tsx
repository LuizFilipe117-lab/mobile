/*
Componente principal da aplicação
*/

import { useState } from "react";
import {View, StyleSheet} from "react-native";
import { colors, spacing } from "../styles/theme";

//Componentes
import TaskHeader from "./TaskHeader";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import TaskFooter from "./TaskFooter";
import ErrorMessage from "./ErrorMessage";

// Estilos do componente
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
});

export default TaskApp;