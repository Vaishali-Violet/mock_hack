import re

# Indian PII Patterns
AADHAAR = r"\b\d{4}\s?\d{4}\s?\d{4}\b"  # 12 digits with optional spaces
PHONE = r"\b[6-9]\d{9}\b"  # Indian mobile numbers
EMAIL = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
PAN = r"\b[A-Z]{5}[0-9]{4}[A-Z]\b"  # PAN card format
CREDIT_CARD = r"\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b"  # 16 digits with optional separators


def mask_pii(value):
    """
    Mask PII data in a string value.
    Returns tuple of (masked_value, detections_list)
    """
    if not isinstance(value, str):
        return value, []
    
    detections = []
    original_value = value
    
    # Detect and mask Aadhaar
    for match in re.finditer(AADHAAR, value):
        detections.append({
            "type": "Aadhaar",
            "value": match.group(),
            "position": match.start()
        })
    value = re.sub(AADHAAR, "XXXX-XXXX-XXXX", value)
    
    # Detect and mask Phone
    for match in re.finditer(PHONE, original_value):
        detections.append({
            "type": "Phone",
            "value": match.group(),
            "position": match.start()
        })
    value = re.sub(PHONE, "XXXXXXXXXX", value)
    
    # Detect and mask Email
    for match in re.finditer(EMAIL, original_value):
        detections.append({
            "type": "Email",
            "value": match.group(),
            "position": match.start()
        })
    value = re.sub(EMAIL, "masked@email.com", value)
    
    # Detect and mask PAN
    for match in re.finditer(PAN, original_value):
        detections.append({
            "type": "PAN",
            "value": match.group(),
            "position": match.start()
        })
    value = re.sub(PAN, "XXXXX0000X", value)
    
    # Detect and mask Credit Card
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


def mask_value_only(value):
    """Simple masking without tracking detections - for CSV processing"""
    if not isinstance(value, str):
        return value
    
    value = re.sub(AADHAAR, "XXXX-XXXX-XXXX", value)
    value = re.sub(PHONE, "XXXXXXXXXX", value)
    value = re.sub(EMAIL, "masked@email.com", value)
    value = re.sub(PAN, "XXXXX0000X", value)
    value = re.sub(CREDIT_CARD, "XXXX-XXXX-XXXX-XXXX", value)
    
    return value
