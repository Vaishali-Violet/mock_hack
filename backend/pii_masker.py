import re
from utils.crypto import encrypt_value

# Indian PII Patterns
AADHAAR = r"\b\d{4}\s?\d{4}\s?\d{4}\b"  # 12 digits with optional spaces
PHONE = r"\b[6-9]\d{9}\b"  # Indian mobile numbers
EMAIL = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
PAN = r"\b[A-Z]{5}[0-9]{4}[A-Z]\b"  # PAN card format
CREDIT_CARD = r"\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b"  # 16 digits with optional separators


def mask_pii(value, masked_types=None):
    """
    Mask PII data in a string value.
    Returns tuple of (masked_value, detections_list)
    """
    if not isinstance(value, str):
        return value, []
    
    # Default to all if not specified
    if masked_types is None:
        masked_types = ["Aadhaar", "Phone", "Email", "PAN", "Credit Card"]
    
    detections = []
    original_value = value
    
    # Detect and mask Aadhaar
    if "Aadhaar" in masked_types:
        for match in re.finditer(AADHAAR, value):
            detections.append({
                "type": "Aadhaar",
                "value": match.group(),
                "position": match.start()
            })
        value = re.sub(AADHAAR, "XXXX-XXXX-XXXX", value)
    
    # Detect and mask Phone
    if "Phone" in masked_types:
        for match in re.finditer(PHONE, original_value):
            detections.append({
                "type": "Phone",
                "value": match.group(),
                "position": match.start()
            })
        value = re.sub(PHONE, "XXXXXXXXXX", value)
    
    # Detect and mask Email
    if "Email" in masked_types:
        for match in re.finditer(EMAIL, original_value):
            detections.append({
                "type": "Email",
                "value": match.group(),
                "position": match.start()
            })
        value = re.sub(EMAIL, "masked@email.com", value)
    
    # Detect and mask PAN
    if "PAN" in masked_types:
        for match in re.finditer(PAN, original_value):
            detections.append({
                "type": "PAN",
                "value": match.group(),
                "position": match.start()
            })
        value = re.sub(PAN, "XXXXX0000X", value)
    
    # Detect and mask Credit Card
    if "Credit Card" in masked_types:
        for match in re.finditer(CREDIT_CARD, original_value):
            # Avoid matching Aadhaar numbers already matched
            if not re.match(AADHAAR, match.group()):
                detections.append({
                    "type": "Credit Card",
                    "value": match.group(),
                    "position": match.start()
                })
        value = re.sub(CREDIT_CARD, "XXXX-XXXX-XXXX-XXXX", value)
    
    return value, detections


def mask_value_only(value, masked_types=None, mode='mask', filename=''):
    """Simple masking or encryption based on mode"""
    if not isinstance(value, str):
        return value
        
    # Default to all if not specified
    if masked_types is None:
        masked_types = ["Aadhaar", "Phone", "Email", "PAN", "Credit Card"]
        
    def get_replacement(match, default_mask):
        if mode == 'encrypt' and filename:
            try:
                return encrypt_value(match.group(), filename)
            except Exception:
                return default_mask
        return default_mask

    if "Aadhaar" in masked_types:
        value = re.sub(AADHAAR, lambda m: get_replacement(m, "XXXX-XXXX-XXXX"), value)
    if "Phone" in masked_types:
        value = re.sub(PHONE, lambda m: get_replacement(m, "XXXXXXXXXX"), value)
    if "Email" in masked_types:
        value = re.sub(EMAIL, lambda m: get_replacement(m, "masked@email.com"), value)
    if "PAN" in masked_types:
        value = re.sub(PAN, lambda m: get_replacement(m, "XXXXX0000X"), value)
    if "Credit Card" in masked_types:
        # A bit more complex for Credit Card to avoid double masking Aadhaar matches
        # We'll essentially do the same logic but need to be careful about overlaps if they exist
        # ideally we run these sequentially so it's fine
        value = re.sub(CREDIT_CARD, lambda m: get_replacement(m, "XXXX-XXXX-XXXX-XXXX"), value)
    
    return value
