import unittest
from pii_masker import mask_pii, mask_value_only

class TestSelectiveMasking(unittest.TestCase):
    def test_mask_all(self):
        text = "Email: test@example.com, Phone: 9876543210"
        masked, _ = mask_pii(text)
        self.assertIn("masked@email.com", masked)
        self.assertIn("XXXXXXXXXX", masked)

    def test_mask_email_only(self):
        text = "Email: test@example.com, Phone: 9876543210"
        masked, _ = mask_pii(text, masked_types=["Email"])
        self.assertIn("masked@email.com", masked)
        self.assertIn("9876543210", masked) # Phone should remain

    def test_mask_phone_only(self):
        text = "Email: test@example.com, Phone: 9876543210"
        masked, _ = mask_pii(text, masked_types=["Phone"])
        self.assertIn("test@example.com", masked) # Email should remain
        self.assertIn("XXXXXXXXXX", masked)

    def test_mask_value_only_email(self):
        text = "test@example.com"
        masked = mask_value_only(text, masked_types=["Email"])
        self.assertEqual(masked, "masked@email.com")

    def test_mask_value_only_none(self):
        text = "test@example.com"
        masked = mask_value_only(text, masked_types=[])
        self.assertEqual(masked, "test@example.com")

if __name__ == '__main__':
    unittest.main()
