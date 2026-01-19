from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os
import base64
from functools import lru_cache

# In a real production app, this should be an environment variable.
SERVER_SALT = b"antigravity_secret_salt"

@lru_cache(maxsize=32)
def derive_key(filename: str) -> bytes:
    """
    Derives a 256-bit key from the filename using PBKDF2HMAC with SHA256.
    CACHED: Key is derived once per filename and reused for all values.
    """
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,              # 32 bytes = 256-bit key
        salt=SERVER_SALT,
        iterations=100_000      # Reduced from 200k for better performance
    )
    return kdf.derive(filename.encode())


# Pre-initialize AESGCM objects cache
_aesgcm_cache = {}

def get_aesgcm(filename: str) -> AESGCM:
    """Get or create cached AESGCM instance for a filename."""
    if filename not in _aesgcm_cache:
        key = derive_key(filename)
        _aesgcm_cache[filename] = AESGCM(key)
    return _aesgcm_cache[filename]


def encrypt_value(value: str, filename: str) -> str:
    """
    Encrypts a value using AES-256-GCM with a key derived from the filename.
    Returns the nonce + ciphertext encoded in base64.
    OPTIMIZED: Uses cached key and AESGCM instance.
    """
    if not value:
        return ""
    
    aesgcm = get_aesgcm(filename)
    nonce = os.urandom(12)      # required for GCM
    
    # Encrypt
    encrypted = aesgcm.encrypt(nonce, value.encode(), None)
    
    # Return base64 encoded nonce + ciphertext
    return base64.b64encode(nonce + encrypted).decode()


def clear_cache():
    """Clear all caches. Call this between different file processing sessions."""
    derive_key.cache_clear()
    _aesgcm_cache.clear()
