import TimelineSection from "../../components/TimelineSection/TimelineSection";
import Container from "../../components/utils/Container/Container";

import { historyTimelineData } from "../../constants/historyTimelineData_1";

import "./../../assets/styles/index.scss";
import styles from "./App.module.scss";

export default function App() {
  return (
    <Container className={styles.container}>
      <TimelineSection
        title="Исторические даты"
        data={historyTimelineData}
      />
    </Container>
  );
}