import unittest
from datetime import date
from operations.scheduler import Plan, due


class SchedulerTest(unittest.TestCase):
    def plan(self, cadence, approved=True):
        return Plan("P1", "A1", "R1", date(2026, 1, 31), cadence, approved)

    def test_weeks_and_month(self):
        end = date(2026, 2, 28)
        weekly = due(self.plan("04W"), end)
        monthly = due(self.plan("MONTH"), end)
        self.assertEqual(weekly[1]["due"], "2026-02-28")
        self.assertEqual(len(due(self.plan("04W"), date(2026, 3, 1))), 2)
        self.assertEqual(due(self.plan("MONTH"), date(2026, 3, 31))[2]["due"], "2026-03-31")
        self.assertEqual(len(monthly), 2)
        self.assertNotEqual(due(self.plan("04W"), date(2026, 4, 1))[2]["due"],
                            due(self.plan("MONTH"), date(2026, 4, 1))[2]["due"])

    def test_stable_keys_and_approval(self):
        p = self.plan("01W")
        a = due(p, date(2026, 2, 7))
        self.assertEqual(a, due(p, date(2026, 2, 7)))
        self.assertEqual(len({r["id"] for r in a}), 2)
        self.assertEqual(due(self.plan("01W", False), date(2026, 3, 1)), [])

    def test_invalid_and_limit(self):
        with self.assertRaises(ValueError):
            due(self.plan("SHIFT"), date(2026, 3, 1))
        with self.assertRaises(ValueError):
            due(self.plan("DAILY"), date(2026, 3, 1), limit=2)
