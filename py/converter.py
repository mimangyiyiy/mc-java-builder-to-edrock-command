
def _d(s):
    import base64 as _b
    return _b.b64decode(s).decode('utf-8')
_d('TUMg5bu6562R6L2s5o2i5ZmoIC0gUHlvZGlkZSBXZWIg5qC45b+D5qih5Z2XICjnsr7nroDniYgp')
import sys
import os
if os.name == _d('bnQ='):
    try:
        import ctypes
        ctypes.windll.kernel32.SetConsoleOutputCP(65001)
    except Exception:
        pass
import io
import math
import struct
import gzip
import zlib
import zipfile
import random
import hashlib
import base64
import subprocess
from pathlib import Path
from collections import defaultdict
from sensitive_filter import SensitiveFilter
_z12 = SensitiveFilter()

def _z16(name):
    if _z12 is None or not _z12.contains(name):
        return name
    return name

class _z08:
    _d('IE1pbmVjcmFmdCBOQlQg')

    def __init__(self, data):
        self.data = data
        self.offset = 0

    def read_byte(self):
        if self.offset >= len(self.data):
            raise ValueError(_d('TkJUICAoKQ=='))
        v = self.data[self.offset]
        self.offset += 1
        return v

    def skip_tag(self, tag_type):
        _d('IHZhbHVlICgp')
        if tag_type == 0:
            return
        elif tag_type == 1:
            self.offset += 1
        elif tag_type == 2:
            self.offset += 2
        elif tag_type == 3:
            self.offset += 4
        elif tag_type == 4:
            self.offset += 8
        elif tag_type == 5:
            self.offset += 4
        elif tag_type == 6:
            self.offset += 8
        elif tag_type == 7:
            length = self.read_int()
            self.offset += length
        elif tag_type == 8:
            length = self.read_short()
            self.offset += length
        elif tag_type == 9:
            et = self.read_byte()
            length = self.read_int()
            for _ in range(length):
                self.skip_tag(et)
        elif tag_type == 10:
            while True:
                ct = self.read_byte()
                if ct == 0:
                    return
                self.read_string()
                self.skip_tag(ct)
        elif tag_type == 11:
            length = self.read_int()
            self.offset += length * 4
        elif tag_type == 12:
            length = self.read_int()
            self.offset += length * 8
        else:
            raise ValueError(f"{_d('IE5CVCA6IA==')}{tag_type}")

    def read_short(self):
        v = struct.unpack(_d('Pmg='), self.data[self.offset:self.offset + 2])[0]
        self.offset += 2
        return v

    def read_int(self):
        v = struct.unpack(_d('Pmk='), self.data[self.offset:self.offset + 4])[0]
        self.offset += 4
        return v

    def read_long(self):
        v = struct.unpack(_d('PnE='), self.data[self.offset:self.offset + 8])[0]
        self.offset += 8
        return v

    def read_float(self):
        v = struct.unpack(_d('PmY='), self.data[self.offset:self.offset + 4])[0]
        self.offset += 4
        return v

    def read_double(self):
        v = struct.unpack(_d('PmQ='), self.data[self.offset:self.offset + 8])[0]
        self.offset += 8
        return v

    def read_string(self):
        length = self.read_short()
        v = self.data[self.offset:self.offset + length].decode(_d('dXRmLTg='))
        self.offset += length
        return v

    def read_byte_array(self):
        length = self.read_int()
        v = self.data[self.offset:self.offset + length]
        self.offset += length
        return v

    def read_int_array(self):
        length = self.read_int()
        v = []
        for _ in range(length):
            v.append(self.read_int())
        return v

    def read_long_array(self):
        length = self.read_int()
        v = []
        for _ in range(length):
            v.append(self.read_long())
        return v

    def read_compound(self):
        data = {}
        while True:
            tag_type = self.read_byte()
            if tag_type == 0:
                break
            name = self.read_string()
            data[name] = self.read_tag(tag_type)
        return data

    def read_root(self):
        _d('IE5CVCAgKCArICksIChkaWN0KQoKICAgICAgICA6IE5CVCAgW11bXVtdCiAgICAgICAgcmVhZF9jb21wb3VuZCgpICwgLAogICAgICAgICwgCiAgICAgICAg')
        root_type = self.read_byte()
        if root_type != 10:
            raise ValueError(f"{_d('TkJUICBUQUdfQ29tcG91bmQoMTApLCAg')}{root_type}")
        self.read_string()
        return self.read_tag(root_type)

    def read_list(self):
        tag_type = self.read_byte()
        length = self.read_int()
        result = []
        for _ in range(length):
            result.append(self.read_tag(tag_type))
        return result

    def read_tag(self, tag_type):
        if tag_type == 1:
            return self.read_byte()
        elif tag_type == 2:
            return self.read_short()
        elif tag_type == 3:
            return self.read_int()
        elif tag_type == 4:
            return self.read_long()
        elif tag_type == 5:
            return self.read_float()
        elif tag_type == 6:
            return self.read_double()
        elif tag_type == 7:
            return self.read_byte_array()
        elif tag_type == 8:
            return self.read_string()
        elif tag_type == 9:
            return self.read_list()
        elif tag_type == 10:
            return self.read_compound()
        elif tag_type == 11:
            return self.read_int_array()
        elif tag_type == 12:
            return self.read_long_array()
        else:
            raise ValueError(f"{_d('IE5CVCA6IA==')}{tag_type}")
_z20 = {0: (_d('bWluZWNyYWZ0OmFpcg=='), {}), 1: (_d('bWluZWNyYWZ0OnN0b25l'), {0: _d('bWluZWNyYWZ0OnN0b25l'), 1: _d('bWluZWNyYWZ0OmdyYW5pdGU='), 2: _d('bWluZWNyYWZ0OnBvbGlzaGVkX2dyYW5pdGU='), 3: _d('bWluZWNyYWZ0OmRpb3JpdGU='), 4: _d('bWluZWNyYWZ0OnBvbGlzaGVkX2Rpb3JpdGU='), 5: _d('bWluZWNyYWZ0OmFuZGVzaXRl'), 6: _d('bWluZWNyYWZ0OnBvbGlzaGVkX2FuZGVzaXRl')}), 2: (_d('bWluZWNyYWZ0OmdyYXNzX2Jsb2Nr'), {}), 3: (_d('bWluZWNyYWZ0OmRpcnQ='), {0: _d('bWluZWNyYWZ0OmRpcnQ='), 1: _d('bWluZWNyYWZ0OmNvYXJzZV9kaXJ0'), 2: _d('bWluZWNyYWZ0OnBvZHpvbA==')}), 4: (_d('bWluZWNyYWZ0OmNvYmJsZXN0b25l'), {}), 5: (_d('bWluZWNyYWZ0Om9ha19wbGFua3M='), {0: _d('bWluZWNyYWZ0Om9ha19wbGFua3M='), 1: _d('bWluZWNyYWZ0OnNwcnVjZV9wbGFua3M='), 2: _d('bWluZWNyYWZ0OmJpcmNoX3BsYW5rcw=='), 3: _d('bWluZWNyYWZ0Omp1bmdsZV9wbGFua3M='), 4: _d('bWluZWNyYWZ0OmFjYWNpYV9wbGFua3M='), 5: _d('bWluZWNyYWZ0OmRhcmtfb2FrX3BsYW5rcw==')}), 6: (_d('bWluZWNyYWZ0OnNhcGxpbmc='), {}), 7: (_d('bWluZWNyYWZ0OmJlZHJvY2s='), {}), 8: (_d('bWluZWNyYWZ0OndhdGVy'), {}), 9: (_d('bWluZWNyYWZ0OndhdGVy'), {}), 10: (_d('bWluZWNyYWZ0OmxhdmE='), {}), 11: (_d('bWluZWNyYWZ0OmxhdmE='), {}), 12: (_d('bWluZWNyYWZ0OnNhbmQ='), {0: _d('bWluZWNyYWZ0OnNhbmQ='), 1: _d('bWluZWNyYWZ0OnJlZF9zYW5k')}), 13: (_d('bWluZWNyYWZ0OmdyYXZlbA=='), {}), 14: (_d('bWluZWNyYWZ0OmdvbGRfb3Jl'), {}), 15: (_d('bWluZWNyYWZ0Omlyb25fb3Jl'), {}), 16: (_d('bWluZWNyYWZ0OmNvYWxfb3Jl'), {}), 17: (_d('bWluZWNyYWZ0Om9ha19sb2c='), {0: _d('bWluZWNyYWZ0Om9ha19sb2c='), 1: _d('bWluZWNyYWZ0OnNwcnVjZV9sb2c='), 2: _d('bWluZWNyYWZ0OmJpcmNoX2xvZw=='), 3: _d('bWluZWNyYWZ0Omp1bmdsZV9sb2c=')}), 18: (_d('bWluZWNyYWZ0Om9ha19sZWF2ZXM='), {0: _d('bWluZWNyYWZ0Om9ha19sZWF2ZXM='), 1: _d('bWluZWNyYWZ0OnNwcnVjZV9sZWF2ZXM='), 2: _d('bWluZWNyYWZ0OmJpcmNoX2xlYXZlcw=='), 3: _d('bWluZWNyYWZ0Omp1bmdsZV9sZWF2ZXM=')}), 19: (_d('bWluZWNyYWZ0OnNwb25nZQ=='), {}), 20: (_d('bWluZWNyYWZ0OmdsYXNz'), {}), 21: (_d('bWluZWNyYWZ0OmxhcGlzX29yZQ=='), {}), 22: (_d('bWluZWNyYWZ0OmxhcGlzX2Jsb2Nr'), {}), 23: (_d('bWluZWNyYWZ0OmRpc3BlbnNlcg=='), {}), 24: (_d('bWluZWNyYWZ0OnNhbmRzdG9uZQ=='), {0: _d('bWluZWNyYWZ0OnNhbmRzdG9uZQ=='), 1: _d('bWluZWNyYWZ0OmNoaXNlbGVkX3NhbmRzdG9uZQ=='), 2: _d('bWluZWNyYWZ0OmN1dF9zYW5kc3RvbmU=')}), 25: (_d('bWluZWNyYWZ0Om5vdGVfYmxvY2s='), {}), 26: (_d('bWluZWNyYWZ0OmJlZA=='), {}), 27: (_d('bWluZWNyYWZ0OmdvbGRlbl9yYWls'), {}), 28: (_d('bWluZWNyYWZ0OmRldGVjdG9yX3JhaWw='), {}), 29: (_d('bWluZWNyYWZ0OnN0aWNreV9waXN0b24='), {}), 30: (_d('bWluZWNyYWZ0OndlYg=='), {}), 31: (_d('bWluZWNyYWZ0OnRhbGxncmFzcw=='), {0: _d('bWluZWNyYWZ0OmRlYWRfYnVzaA=='), 1: _d('bWluZWNyYWZ0OnRhbGxncmFzcw=='), 2: _d('bWluZWNyYWZ0OmZlcm4=')}), 32: (_d('bWluZWNyYWZ0OmRlYWRidXNo'), {}), 33: (_d('bWluZWNyYWZ0OnBpc3Rvbg=='), {}), 34: (_d('bWluZWNyYWZ0OnBpc3Rvbl9oZWFk'), {}), 35: (_d('bWluZWNyYWZ0OndoaXRlX3dvb2w='), {0: _d('bWluZWNyYWZ0OndoaXRlX3dvb2w='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV93b29s'), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfd29vbA=='), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfd29vbA=='), 4: _d('bWluZWNyYWZ0OnllbGxvd193b29s'), 5: _d('bWluZWNyYWZ0OmxpbWVfd29vbA=='), 6: _d('bWluZWNyYWZ0OnBpbmtfd29vbA=='), 7: _d('bWluZWNyYWZ0OmdyYXlfd29vbA=='), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfd29vbA=='), 9: _d('bWluZWNyYWZ0OmN5YW5fd29vbA=='), 10: _d('bWluZWNyYWZ0OnB1cnBsZV93b29s'), 11: _d('bWluZWNyYWZ0OmJsdWVfd29vbA=='), 12: _d('bWluZWNyYWZ0OmJyb3duX3dvb2w='), 13: _d('bWluZWNyYWZ0OmdyZWVuX3dvb2w='), 14: _d('bWluZWNyYWZ0OnJlZF93b29s'), 15: _d('bWluZWNyYWZ0OmJsYWNrX3dvb2w=')}), 37: (_d('bWluZWNyYWZ0OnJlZF9mbG93ZXI='), {}), 38: (_d('bWluZWNyYWZ0OmJsdWVfb3JjaGlk'), {}), 39: (_d('bWluZWNyYWZ0OmJyb3duX211c2hyb29t'), {}), 40: (_d('bWluZWNyYWZ0OnJlZF9tdXNocm9vbQ=='), {}), 41: (_d('bWluZWNyYWZ0OmdvbGRfYmxvY2s='), {}), 42: (_d('bWluZWNyYWZ0Omlyb25fYmxvY2s='), {}), 43: (_d('bWluZWNyYWZ0OnN0b25lX3NsYWI='), {0: _d('bWluZWNyYWZ0OnN0b25lX3NsYWI='), 1: _d('bWluZWNyYWZ0OnNhbmRzdG9uZV9zbGFi'), 2: _d('bWluZWNyYWZ0Ondvb2Rlbl9zbGFi'), 3: _d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3NsYWI='), 4: _d('bWluZWNyYWZ0OmJyaWNrX3NsYWI='), 5: _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3NsYWI='), 6: _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19zbGFi'), 7: _d('bWluZWNyYWZ0OnF1YXJ0el9zbGFi')}), 44: (_d('bWluZWNyYWZ0OnN0b25lX3NsYWI='), {0: _d('bWluZWNyYWZ0OnN0b25lX3NsYWI='), 1: _d('bWluZWNyYWZ0OnNhbmRzdG9uZV9zbGFi'), 2: _d('bWluZWNyYWZ0Ondvb2Rlbl9zbGFi'), 3: _d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3NsYWI='), 4: _d('bWluZWNyYWZ0OmJyaWNrX3NsYWI='), 5: _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3NsYWI='), 6: _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19zbGFi'), 7: _d('bWluZWNyYWZ0OnF1YXJ0el9zbGFi')}), 45: (_d('bWluZWNyYWZ0OmJyaWNrX2Jsb2Nr'), {}), 46: (_d('bWluZWNyYWZ0OnRudA=='), {}), 47: (_d('bWluZWNyYWZ0OmJvb2tzaGVsZg=='), {}), 48: (_d('bWluZWNyYWZ0Om1vc3N5X2NvYmJsZXN0b25l'), {}), 49: (_d('bWluZWNyYWZ0Om9ic2lkaWFu'), {}), 50: (_d('bWluZWNyYWZ0OnRvcmNo'), {}), 51: (_d('bWluZWNyYWZ0OmZpcmU='), {}), 52: (_d('bWluZWNyYWZ0OnNwYXduZXI='), {}), 53: (_d('bWluZWNyYWZ0Om9ha19zdGFpcnM='), {}), 54: (_d('bWluZWNyYWZ0OmNoZXN0'), {}), 55: (_d('bWluZWNyYWZ0OnJlZHN0b25lX3dpcmU='), {}), 56: (_d('bWluZWNyYWZ0OmRpYW1vbmRfb3Jl'), {}), 57: (_d('bWluZWNyYWZ0OmRpYW1vbmRfYmxvY2s='), {}), 58: (_d('bWluZWNyYWZ0OmNyYWZ0aW5nX3RhYmxl'), {}), 59: (_d('bWluZWNyYWZ0OndoZWF0'), {}), 60: (_d('bWluZWNyYWZ0OmZhcm1sYW5k'), {}), 61: (_d('bWluZWNyYWZ0OmZ1cm5hY2U='), {}), 62: (_d('bWluZWNyYWZ0OmxpdF9mdXJuYWNl'), {}), 63: (_d('bWluZWNyYWZ0OnN0YW5kaW5nX3NpZ24='), {}), 64: (_d('bWluZWNyYWZ0Ondvb2Rlbl9kb29y'), {}), 65: (_d('bWluZWNyYWZ0OmxhZGRlcg=='), {}), 66: (_d('bWluZWNyYWZ0OnJhaWw='), {}), 67: (_d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3N0YWlycw=='), {}), 68: (_d('bWluZWNyYWZ0OndhbGxfc2lnbg=='), {}), 69: (_d('bWluZWNyYWZ0OmxldmVy'), {}), 70: (_d('bWluZWNyYWZ0OnN0b25lX3ByZXNzdXJlX3BsYXRl'), {}), 71: (_d('bWluZWNyYWZ0Omlyb25fZG9vcg=='), {}), 72: (_d('bWluZWNyYWZ0Ondvb2Rlbl9wcmVzc3VyZV9wbGF0ZQ=='), {}), 73: (_d('bWluZWNyYWZ0OnJlZHN0b25lX29yZQ=='), {}), 74: (_d('bWluZWNyYWZ0OmxpdF9yZWRzdG9uZV9vcmU='), {}), 75: (_d('bWluZWNyYWZ0OnVubGl0X3JlZHN0b25lX3RvcmNo'), {}), 76: (_d('bWluZWNyYWZ0OnJlZHN0b25lX3RvcmNo'), {}), 77: (_d('bWluZWNyYWZ0OnN0b25lX2J1dHRvbg=='), {}), 78: (_d('bWluZWNyYWZ0OnNub3dfbGF5ZXI='), {}), 79: (_d('bWluZWNyYWZ0OmljZQ=='), {}), 80: (_d('bWluZWNyYWZ0OnNub3c='), {}), 81: (_d('bWluZWNyYWZ0OmNhY3R1cw=='), {}), 82: (_d('bWluZWNyYWZ0OmNsYXk='), {}), 83: (_d('bWluZWNyYWZ0OnJlZWRz'), {}), 84: (_d('bWluZWNyYWZ0Omp1a2Vib3g='), {}), 85: (_d('bWluZWNyYWZ0Om9ha19mZW5jZQ=='), {}), 86: (_d('bWluZWNyYWZ0OnB1bXBraW4='), {}), 87: (_d('bWluZWNyYWZ0Om5ldGhlcnJhY2s='), {}), 88: (_d('bWluZWNyYWZ0OnNvdWxfc2FuZA=='), {}), 89: (_d('bWluZWNyYWZ0Omdsb3dzdG9uZQ=='), {}), 90: (_d('bWluZWNyYWZ0OnBvcnRhbA=='), {}), 91: (_d('bWluZWNyYWZ0OmphY2tfb19sYW50ZXJu'), {}), 92: (_d('bWluZWNyYWZ0OmNha2U='), {}), 93: (_d('bWluZWNyYWZ0OnJlcGVhdGVy'), {}), 94: (_d('bWluZWNyYWZ0OnBvd2VyZWRfcmVwZWF0ZXI='), {}), 95: (_d('bWluZWNyYWZ0OnN0YWluZWRfZ2xhc3M='), {0: _d('bWluZWNyYWZ0OndoaXRlX3N0YWluZWRfZ2xhc3M='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV9zdGFpbmVkX2dsYXNz'), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfc3RhaW5lZF9nbGFzcw=='), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfc3RhaW5lZF9nbGFzcw=='), 4: _d('bWluZWNyYWZ0OnllbGxvd19zdGFpbmVkX2dsYXNz'), 5: _d('bWluZWNyYWZ0OmxpbWVfc3RhaW5lZF9nbGFzcw=='), 6: _d('bWluZWNyYWZ0OnBpbmtfc3RhaW5lZF9nbGFzcw=='), 7: _d('bWluZWNyYWZ0OmdyYXlfc3RhaW5lZF9nbGFzcw=='), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfc3RhaW5lZF9nbGFzcw=='), 9: _d('bWluZWNyYWZ0OmN5YW5fc3RhaW5lZF9nbGFzcw=='), 10: _d('bWluZWNyYWZ0OnB1cnBsZV9zdGFpbmVkX2dsYXNz'), 11: _d('bWluZWNyYWZ0OmJsdWVfc3RhaW5lZF9nbGFzcw=='), 12: _d('bWluZWNyYWZ0OmJyb3duX3N0YWluZWRfZ2xhc3M='), 13: _d('bWluZWNyYWZ0OmdyZWVuX3N0YWluZWRfZ2xhc3M='), 14: _d('bWluZWNyYWZ0OnJlZF9zdGFpbmVkX2dsYXNz'), 15: _d('bWluZWNyYWZ0OmJsYWNrX3N0YWluZWRfZ2xhc3M=')}), 96: (_d('bWluZWNyYWZ0OnRyYXBkb29y'), {}), 97: (_d('bWluZWNyYWZ0Om1vbnN0ZXJfZWdn'), {}), 98: (_d('bWluZWNyYWZ0OnN0b25lX2JyaWNrcw=='), {0: _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrcw=='), 1: _d('bWluZWNyYWZ0Om1vc3N5X3N0b25lX2JyaWNrcw=='), 2: _d('bWluZWNyYWZ0OmNyYWNrZWRfc3RvbmVfYnJpY2tz'), 3: _d('bWluZWNyYWZ0OmNoaXNlbGVkX3N0b25lX2JyaWNrcw==')}), 99: (_d('bWluZWNyYWZ0OmJyb3duX211c2hyb29tX2Jsb2Nr'), {}), 100: (_d('bWluZWNyYWZ0OnJlZF9tdXNocm9vbV9ibG9jaw=='), {}), 101: (_d('bWluZWNyYWZ0Omlyb25fYmFycw=='), {}), 102: (_d('bWluZWNyYWZ0OmdsYXNzX3BhbmU='), {}), 103: (_d('bWluZWNyYWZ0Om1lbG9uX2Jsb2Nr'), {}), 104: (_d('bWluZWNyYWZ0OnB1bXBraW5fc3RlbQ=='), {}), 105: (_d('bWluZWNyYWZ0Om1lbG9uX3N0ZW0='), {}), 106: (_d('bWluZWNyYWZ0OnZpbmU='), {}), 107: (_d('bWluZWNyYWZ0OmZlbmNlX2dhdGU='), {}), 108: (_d('bWluZWNyYWZ0OmJyaWNrX3N0YWlycw=='), {}), 109: (_d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3N0YWlycw=='), {}), 110: (_d('bWluZWNyYWZ0Om15Y2VsaXVt'), {}), 111: (_d('bWluZWNyYWZ0OndhdGVybGlseQ=='), {}), 112: (_d('bWluZWNyYWZ0Om5ldGhlcl9icmljaw=='), {}), 113: (_d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19mZW5jZQ=='), {}), 114: (_d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19zdGFpcnM='), {}), 115: (_d('bWluZWNyYWZ0Om5ldGhlcl93YXJ0'), {}), 116: (_d('bWluZWNyYWZ0OmVuY2hhbnRpbmdfdGFibGU='), {}), 117: (_d('bWluZWNyYWZ0OmJyZXdpbmdfc3RhbmQ='), {}), 118: (_d('bWluZWNyYWZ0OmNhdWxkcm9u'), {}), 119: (_d('bWluZWNyYWZ0OmVuZF9wb3J0YWw='), {}), 120: (_d('bWluZWNyYWZ0OmVuZF9wb3J0YWxfZnJhbWU='), {}), 121: (_d('bWluZWNyYWZ0OmVuZF9zdG9uZQ=='), {}), 122: (_d('bWluZWNyYWZ0OmRyYWdvbl9lZ2c='), {}), 123: (_d('bWluZWNyYWZ0OnJlZHN0b25lX2xhbXA='), {}), 124: (_d('bWluZWNyYWZ0OmxpdF9yZWRzdG9uZV9sYW1w'), {}), 125: (_d('bWluZWNyYWZ0Ondvb2Rlbl9zbGFi'), {0: _d('bWluZWNyYWZ0Om9ha19zbGFi'), 1: _d('bWluZWNyYWZ0OnNwcnVjZV9zbGFi'), 2: _d('bWluZWNyYWZ0OmJpcmNoX3NsYWI='), 3: _d('bWluZWNyYWZ0Omp1bmdsZV9zbGFi'), 4: _d('bWluZWNyYWZ0OmFjYWNpYV9zbGFi'), 5: _d('bWluZWNyYWZ0OmRhcmtfb2FrX3NsYWI=')}), 126: (_d('bWluZWNyYWZ0Ondvb2Rlbl9zbGFi'), {0: _d('bWluZWNyYWZ0Om9ha19zbGFi'), 1: _d('bWluZWNyYWZ0OnNwcnVjZV9zbGFi'), 2: _d('bWluZWNyYWZ0OmJpcmNoX3NsYWI='), 3: _d('bWluZWNyYWZ0Omp1bmdsZV9zbGFi'), 4: _d('bWluZWNyYWZ0OmFjYWNpYV9zbGFi'), 5: _d('bWluZWNyYWZ0OmRhcmtfb2FrX3NsYWI=')}), 127: (_d('bWluZWNyYWZ0OmNvY29h'), {}), 128: (_d('bWluZWNyYWZ0OnNhbmRzdG9uZV9zdGFpcnM='), {}), 129: (_d('bWluZWNyYWZ0OmVtZXJhbGRfb3Jl'), {}), 130: (_d('bWluZWNyYWZ0OmVuZGVyX2NoZXN0'), {}), 131: (_d('bWluZWNyYWZ0OnRyaXB3aXJlX2hvb2s='), {}), 132: (_d('bWluZWNyYWZ0OnRyaXB3aXJl'), {}), 133: (_d('bWluZWNyYWZ0OmVtZXJhbGRfYmxvY2s='), {}), 134: (_d('bWluZWNyYWZ0OnNwcnVjZV9zdGFpcnM='), {}), 135: (_d('bWluZWNyYWZ0OmJpcmNoX3N0YWlycw=='), {}), 136: (_d('bWluZWNyYWZ0Omp1bmdsZV9zdGFpcnM='), {}), 137: (_d('bWluZWNyYWZ0OmNvbW1hbmRfYmxvY2s='), {}), 138: (_d('bWluZWNyYWZ0OmJlYWNvbg=='), {}), 139: (_d('bWluZWNyYWZ0OnN0b25lX3dhbGw='), {}), 140: (_d('bWluZWNyYWZ0OmZsb3dlcl9wb3Q='), {}), 141: (_d('bWluZWNyYWZ0OmNhcnJvdA=='), {}), 142: (_d('bWluZWNyYWZ0OnBvdGF0bw=='), {}), 143: (_d('bWluZWNyYWZ0Ondvb2Rlbl9idXR0b24='), {}), 144: (_d('bWluZWNyYWZ0OnNrdWxs'), {}), 145: (_d('bWluZWNyYWZ0OmFudmls'), {}), 146: (_d('bWluZWNyYWZ0OnRyYXBwZWRfY2hlc3Q='), {}), 147: (_d('bWluZWNyYWZ0OndlaWdodGVkX3ByZXNzdXJlX3BsYXRlX2xpZ2h0'), {}), 148: (_d('bWluZWNyYWZ0OndlaWdodGVkX3ByZXNzdXJlX3BsYXRlX2hlYXZ5'), {}), 149: (_d('bWluZWNyYWZ0OmRheWxpZ2h0X2RldGVjdG9y'), {}), 150: (_d('bWluZWNyYWZ0OnJlZHN0b25lX2Jsb2Nr'), {}), 151: (_d('bWluZWNyYWZ0OnF1YXJ0el9vcmU='), {}), 152: (_d('bWluZWNyYWZ0OmhvcHBlcg=='), {}), 153: (_d('bWluZWNyYWZ0OnF1YXJ0el9ibG9jaw=='), {0: _d('bWluZWNyYWZ0OnF1YXJ0el9ibG9jaw=='), 1: _d('bWluZWNyYWZ0OmNoaXNlbGVkX3F1YXJ0el9ibG9jaw=='), 2: _d('bWluZWNyYWZ0OnF1YXJ0el9waWxsYXI=')}), 154: (_d('bWluZWNyYWZ0OnF1YXJ0el9zdGFpcnM='), {}), 155: (_d('bWluZWNyYWZ0OmFjdGl2YXRvcl9yYWls'), {}), 156: (_d('bWluZWNyYWZ0OmRyb3BwZXI='), {}), 157: (_d('bWluZWNyYWZ0OndoaXRlX3N0YWluZWRfaGFyZGVuZWRfY2xheQ=='), {0: _d('bWluZWNyYWZ0OndoaXRlX3RlcnJhY290dGE='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV90ZXJyYWNvdHRh'), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfdGVycmFjb3R0YQ=='), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfdGVycmFjb3R0YQ=='), 4: _d('bWluZWNyYWZ0OnllbGxvd190ZXJyYWNvdHRh'), 5: _d('bWluZWNyYWZ0OmxpbWVfdGVycmFjb3R0YQ=='), 6: _d('bWluZWNyYWZ0OnBpbmtfdGVycmFjb3R0YQ=='), 7: _d('bWluZWNyYWZ0OmdyYXlfdGVycmFjb3R0YQ=='), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfdGVycmFjb3R0YQ=='), 9: _d('bWluZWNyYWZ0OmN5YW5fdGVycmFjb3R0YQ=='), 10: _d('bWluZWNyYWZ0OnB1cnBsZV90ZXJyYWNvdHRh'), 11: _d('bWluZWNyYWZ0OmJsdWVfdGVycmFjb3R0YQ=='), 12: _d('bWluZWNyYWZ0OmJyb3duX3RlcnJhY290dGE='), 13: _d('bWluZWNyYWZ0OmdyZWVuX3RlcnJhY290dGE='), 14: _d('bWluZWNyYWZ0OnJlZF90ZXJyYWNvdHRh'), 15: _d('bWluZWNyYWZ0OmJsYWNrX3RlcnJhY290dGE=')}), 158: (_d('bWluZWNyYWZ0OmhheV9ibG9jaw=='), {}), 159: (_d('bWluZWNyYWZ0OndoaXRlX3RlcnJhY290dGE='), {0: _d('bWluZWNyYWZ0OndoaXRlX3RlcnJhY290dGE='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV90ZXJyYWNvdHRh'), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfdGVycmFjb3R0YQ=='), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfdGVycmFjb3R0YQ=='), 4: _d('bWluZWNyYWZ0OnllbGxvd190ZXJyYWNvdHRh'), 5: _d('bWluZWNyYWZ0OmxpbWVfdGVycmFjb3R0YQ=='), 6: _d('bWluZWNyYWZ0OnBpbmtfdGVycmFjb3R0YQ=='), 7: _d('bWluZWNyYWZ0OmdyYXlfdGVycmFjb3R0YQ=='), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfdGVycmFjb3R0YQ=='), 9: _d('bWluZWNyYWZ0OmN5YW5fdGVycmFjb3R0YQ=='), 10: _d('bWluZWNyYWZ0OnB1cnBsZV90ZXJyYWNvdHRh'), 11: _d('bWluZWNyYWZ0OmJsdWVfdGVycmFjb3R0YQ=='), 12: _d('bWluZWNyYWZ0OmJyb3duX3RlcnJhY290dGE='), 13: _d('bWluZWNyYWZ0OmdyZWVuX3RlcnJhY290dGE='), 14: _d('bWluZWNyYWZ0OnJlZF90ZXJyYWNvdHRh'), 15: _d('bWluZWNyYWZ0OmJsYWNrX3RlcnJhY290dGE=')}), 160: (_d('bWluZWNyYWZ0OndoaXRlX3N0YWluZWRfZ2xhc3NfcGFuZQ=='), {}), 161: (_d('bWluZWNyYWZ0OmFjYWNpYV9sZWF2ZXM='), {0: _d('bWluZWNyYWZ0OmFjYWNpYV9sZWF2ZXM='), 1: _d('bWluZWNyYWZ0OmRhcmtfb2FrX2xlYXZlcw==')}), 162: (_d('bWluZWNyYWZ0OmFjYWNpYV9sb2c='), {0: _d('bWluZWNyYWZ0OmFjYWNpYV9sb2c='), 1: _d('bWluZWNyYWZ0OmRhcmtfb2FrX2xvZw==')}), 163: (_d('bWluZWNyYWZ0OmFjYWNpYV9zdGFpcnM='), {}), 164: (_d('bWluZWNyYWZ0OmRhcmtfb2FrX3N0YWlycw=='), {}), 165: (_d('bWluZWNyYWZ0OnNsaW1lX2Jsb2Nr'), {}), 166: (_d('bWluZWNyYWZ0OmJhcnJpZXI='), {}), 167: (_d('bWluZWNyYWZ0Omlyb25fdHJhcGRvb3I='), {}), 168: (_d('bWluZWNyYWZ0OnByaXNtYXJpbmU='), {0: _d('bWluZWNyYWZ0OnByaXNtYXJpbmU='), 1: _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfYnJpY2tz'), 2: _d('bWluZWNyYWZ0OmRhcmtfcHJpc21hcmluZQ==')}), 169: (_d('bWluZWNyYWZ0OnNlYV9sYW50ZXJu'), {}), 170: (_d('bWluZWNyYWZ0OmhheV9ibG9jaw=='), {}), 171: (_d('bWluZWNyYWZ0OmNhcnBldA=='), {0: _d('bWluZWNyYWZ0OndoaXRlX2NhcnBldA=='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV9jYXJwZXQ='), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfY2FycGV0'), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY2FycGV0'), 4: _d('bWluZWNyYWZ0OnllbGxvd19jYXJwZXQ='), 5: _d('bWluZWNyYWZ0OmxpbWVfY2FycGV0'), 6: _d('bWluZWNyYWZ0OnBpbmtfY2FycGV0'), 7: _d('bWluZWNyYWZ0OmdyYXlfY2FycGV0'), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY2FycGV0'), 9: _d('bWluZWNyYWZ0OmN5YW5fY2FycGV0'), 10: _d('bWluZWNyYWZ0OnB1cnBsZV9jYXJwZXQ='), 11: _d('bWluZWNyYWZ0OmJsdWVfY2FycGV0'), 12: _d('bWluZWNyYWZ0OmJyb3duX2NhcnBldA=='), 13: _d('bWluZWNyYWZ0OmdyZWVuX2NhcnBldA=='), 14: _d('bWluZWNyYWZ0OnJlZF9jYXJwZXQ='), 15: _d('bWluZWNyYWZ0OmJsYWNrX2NhcnBldA==')}), 172: (_d('bWluZWNyYWZ0OmhhcmRlbmVkX2NsYXk='), {}), 173: (_d('bWluZWNyYWZ0OmNvYWxfYmxvY2s='), {}), 174: (_d('bWluZWNyYWZ0OnBhY2tlZF9pY2U='), {}), 175: (_d('bWluZWNyYWZ0OmRvdWJsZV9wbGFudA=='), {}), 179: (_d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmU='), {0: _d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmU='), 1: _d('bWluZWNyYWZ0OmNoaXNlbGVkX3JlZF9zYW5kc3RvbmU='), 2: _d('bWluZWNyYWZ0OmN1dF9yZWRfc2FuZHN0b25l')}), 180: (_d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmVfc3RhaXJz'), {}), 181: (_d('bWluZWNyYWZ0OmRvdWJsZV9zdG9uZV9zbGFiMg=='), {}), 182: (_d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmVfc2xhYg=='), {}), 183: (_d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZV9nYXRl'), {}), 184: (_d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNlX2dhdGU='), {}), 185: (_d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZV9nYXRl'), {}), 186: (_d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNlX2dhdGU='), {}), 187: (_d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZV9nYXRl'), {}), 188: (_d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZQ=='), {}), 189: (_d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNl'), {}), 190: (_d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZQ=='), {}), 191: (_d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNl'), {}), 192: (_d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZQ=='), {}), 193: (_d('bWluZWNyYWZ0OnNwcnVjZV9kb29y'), {}), 194: (_d('bWluZWNyYWZ0OmJpcmNoX2Rvb3I='), {}), 195: (_d('bWluZWNyYWZ0Omp1bmdsZV9kb29y'), {}), 196: (_d('bWluZWNyYWZ0OmFjYWNpYV9kb29y'), {}), 197: (_d('bWluZWNyYWZ0OmRhcmtfb2FrX2Rvb3I='), {}), 198: (_d('bWluZWNyYWZ0OmVuZF9yb2Q='), {}), 199: (_d('bWluZWNyYWZ0OmNob3J1c19wbGFudA=='), {}), 200: (_d('bWluZWNyYWZ0OmNob3J1c19mbG93ZXI='), {}), 201: (_d('bWluZWNyYWZ0OnB1cnB1cl9ibG9jaw=='), {}), 202: (_d('bWluZWNyYWZ0OnB1cnB1cl9waWxsYXI='), {}), 203: (_d('bWluZWNyYWZ0OnB1cnB1cl9zdGFpcnM='), {}), 204: (_d('bWluZWNyYWZ0OnB1cnB1cl9zbGFi'), {}), 205: (_d('bWluZWNyYWZ0OmVuZF9zdG9uZV9icmlja3M='), {}), 206: (_d('bWluZWNyYWZ0OmJlZXRyb290'), {}), 207: (_d('bWluZWNyYWZ0OmdyYXNzX3BhdGg='), {}), 208: (_d('bWluZWNyYWZ0OmVuZF9nYXRld2F5'), {}), 209: (_d('bWluZWNyYWZ0OnJlcGVhdGluZ19jb21tYW5kX2Jsb2Nr'), {}), 210: (_d('bWluZWNyYWZ0OmNoYWluX2NvbW1hbmRfYmxvY2s='), {}), 211: (_d('bWluZWNyYWZ0OmZyb3N0ZWRfaWNl'), {}), 212: (_d('bWluZWNyYWZ0Om1hZ21hX2Jsb2Nr'), {}), 213: (_d('bWluZWNyYWZ0Om5ldGhlcl93YXJ0X2Jsb2Nr'), {}), 214: (_d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2s='), {}), 215: (_d('bWluZWNyYWZ0OmJvbmVfYmxvY2s='), {}), 216: (_d('bWluZWNyYWZ0OnN0cnVjdHVyZV92b2lk'), {}), 217: (_d('bWluZWNyYWZ0Om9ic2VydmVy'), {}), 218: (_d('bWluZWNyYWZ0OndoaXRlX3NodWxrZXJfYm94'), {}), 219: (_d('bWluZWNyYWZ0Om9yYW5nZV9zaHVsa2VyX2JveA=='), {}), 220: (_d('bWluZWNyYWZ0Om1hZ2VudGFfc2h1bGtlcl9ib3g='), {}), 221: (_d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfc2h1bGtlcl9ib3g='), {}), 222: (_d('bWluZWNyYWZ0OnllbGxvd19zaHVsa2VyX2JveA=='), {}), 223: (_d('bWluZWNyYWZ0OmxpbWVfc2h1bGtlcl9ib3g='), {}), 224: (_d('bWluZWNyYWZ0OnBpbmtfc2h1bGtlcl9ib3g='), {}), 225: (_d('bWluZWNyYWZ0OmdyYXlfc2h1bGtlcl9ib3g='), {}), 226: (_d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfc2h1bGtlcl9ib3g='), {}), 227: (_d('bWluZWNyYWZ0OmN5YW5fc2h1bGtlcl9ib3g='), {}), 228: (_d('bWluZWNyYWZ0OnB1cnBsZV9zaHVsa2VyX2JveA=='), {}), 229: (_d('bWluZWNyYWZ0OmJsdWVfc2h1bGtlcl9ib3g='), {}), 230: (_d('bWluZWNyYWZ0OmJyb3duX3NodWxrZXJfYm94'), {}), 231: (_d('bWluZWNyYWZ0OmdyZWVuX3NodWxrZXJfYm94'), {}), 232: (_d('bWluZWNyYWZ0OnJlZF9zaHVsa2VyX2JveA=='), {}), 233: (_d('bWluZWNyYWZ0OmJsYWNrX3NodWxrZXJfYm94'), {}), 234: (_d('bWluZWNyYWZ0OndoaXRlX2dsYXplZF90ZXJyYWNvdHRh'), {}), 235: (_d('bWluZWNyYWZ0Om9yYW5nZV9nbGF6ZWRfdGVycmFjb3R0YQ=='), {}), 236: (_d('bWluZWNyYWZ0Om1hZ2VudGFfZ2xhemVkX3RlcnJhY290dGE='), {}), 237: (_d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfZ2xhemVkX3RlcnJhY290dGE='), {}), 238: (_d('bWluZWNyYWZ0OnllbGxvd19nbGF6ZWRfdGVycmFjb3R0YQ=='), {}), 239: (_d('bWluZWNyYWZ0OmxpbWVfZ2xhemVkX3RlcnJhY290dGE='), {}), 240: (_d('bWluZWNyYWZ0OnBpbmtfZ2xhemVkX3RlcnJhY290dGE='), {}), 241: (_d('bWluZWNyYWZ0OmdyYXlfZ2xhemVkX3RlcnJhY290dGE='), {}), 242: (_d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfZ2xhemVkX3RlcnJhY290dGE='), {}), 243: (_d('bWluZWNyYWZ0OmN5YW5fZ2xhemVkX3RlcnJhY290dGE='), {}), 244: (_d('bWluZWNyYWZ0OnB1cnBsZV9nbGF6ZWRfdGVycmFjb3R0YQ=='), {}), 245: (_d('bWluZWNyYWZ0OmJsdWVfZ2xhemVkX3RlcnJhY290dGE='), {}), 246: (_d('bWluZWNyYWZ0OmJyb3duX2dsYXplZF90ZXJyYWNvdHRh'), {}), 247: (_d('bWluZWNyYWZ0OmdyZWVuX2dsYXplZF90ZXJyYWNvdHRh'), {}), 248: (_d('bWluZWNyYWZ0OnJlZF9nbGF6ZWRfdGVycmFjb3R0YQ=='), {}), 249: (_d('bWluZWNyYWZ0OmJsYWNrX2dsYXplZF90ZXJyYWNvdHRh'), {}), 250: (_d('bWluZWNyYWZ0OmNvbmNyZXRl'), {0: _d('bWluZWNyYWZ0OndoaXRlX2NvbmNyZXRl'), 1: _d('bWluZWNyYWZ0Om9yYW5nZV9jb25jcmV0ZQ=='), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfY29uY3JldGU='), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY29uY3JldGU='), 4: _d('bWluZWNyYWZ0OnllbGxvd19jb25jcmV0ZQ=='), 5: _d('bWluZWNyYWZ0OmxpbWVfY29uY3JldGU='), 6: _d('bWluZWNyYWZ0OnBpbmtfY29uY3JldGU='), 7: _d('bWluZWNyYWZ0OmdyYXlfY29uY3JldGU='), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY29uY3JldGU='), 9: _d('bWluZWNyYWZ0OmN5YW5fY29uY3JldGU='), 10: _d('bWluZWNyYWZ0OnB1cnBsZV9jb25jcmV0ZQ=='), 11: _d('bWluZWNyYWZ0OmJsdWVfY29uY3JldGU='), 12: _d('bWluZWNyYWZ0OmJyb3duX2NvbmNyZXRl'), 13: _d('bWluZWNyYWZ0OmdyZWVuX2NvbmNyZXRl'), 14: _d('bWluZWNyYWZ0OnJlZF9jb25jcmV0ZQ=='), 15: _d('bWluZWNyYWZ0OmJsYWNrX2NvbmNyZXRl')}), 251: (_d('bWluZWNyYWZ0OmNvbmNyZXRlX3Bvd2Rlcg=='), {0: _d('bWluZWNyYWZ0OndoaXRlX2NvbmNyZXRlX3Bvd2Rlcg=='), 1: _d('bWluZWNyYWZ0Om9yYW5nZV9jb25jcmV0ZV9wb3dkZXI='), 2: _d('bWluZWNyYWZ0Om1hZ2VudGFfY29uY3JldGVfcG93ZGVy'), 3: _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY29uY3JldGVfcG93ZGVy'), 4: _d('bWluZWNyYWZ0OnllbGxvd19jb25jcmV0ZV9wb3dkZXI='), 5: _d('bWluZWNyYWZ0OmxpbWVfY29uY3JldGVfcG93ZGVy'), 6: _d('bWluZWNyYWZ0OnBpbmtfY29uY3JldGVfcG93ZGVy'), 7: _d('bWluZWNyYWZ0OmdyYXlfY29uY3JldGVfcG93ZGVy'), 8: _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY29uY3JldGVfcG93ZGVy'), 9: _d('bWluZWNyYWZ0OmN5YW5fY29uY3JldGVfcG93ZGVy'), 10: _d('bWluZWNyYWZ0OnB1cnBsZV9jb25jcmV0ZV9wb3dkZXI='), 11: _d('bWluZWNyYWZ0OmJsdWVfY29uY3JldGVfcG93ZGVy'), 12: _d('bWluZWNyYWZ0OmJyb3duX2NvbmNyZXRlX3Bvd2Rlcg=='), 13: _d('bWluZWNyYWZ0OmdyZWVuX2NvbmNyZXRlX3Bvd2Rlcg=='), 14: _d('bWluZWNyYWZ0OnJlZF9jb25jcmV0ZV9wb3dkZXI='), 15: _d('bWluZWNyYWZ0OmJsYWNrX2NvbmNyZXRlX3Bvd2Rlcg==')}), 252: (_d('bWluZWNyYWZ0OnN0cnVjdHVyZV9ibG9jaw=='), {}), 255: (_d('bWluZWNyYWZ0OnN0cnVjdHVyZV9ibG9jaw=='), {})}

def _z17(bid, data=0):
    _d('IG51bWVyaWMgSUQgKyBkYXRhIA==')
    entry = _z20.get(bid)
    if entry is None:
        return None
    (default, variants) = entry
    return variants.get(data, default)

def _z22(data, i):
    _d('IE1pbmVjcmFmdCBWYXJJbnQgKHZhbHVlLCBuZXdfaW5kZXgp')
    value = 0
    shift = 0
    while i < len(data):
        byte = data[i]
        i += 1
        value |= (byte & 127) << shift
        if byte & 128 == 0:
            break
        shift += 7
    return (value, i)

def _z13(raw):
    _d('IGd6aXAgLyB6bGliIC8gIE5CVCA=')
    if raw[:2] == b'\x1f\x8b':
        try:
            return gzip.decompress(raw)
        except Exception:
            pass
    try:
        return zlib.decompress(raw)
    except Exception:
        return raw

def _z14(chunk_bytes):
    _d('IEFudmlsIGNodW5rICBOQlQgWyh3eCx3eSx3eixuYW1lKV0=')
    try:
        nbt = _z13(chunk_bytes)
        root = _z08(nbt).read_root()
        level = root.get(_d('TGV2ZWw='), {})
        cx = level.get(_d('eFBvcw=='), 0)
        cz = level.get(_d('elBvcw=='), 0)
        sections = level.get(_d('U2VjdGlvbnM='), [])
        blocks = []
        for sec in sections:
            sy = sec.get(_d('WQ=='), 0)
            states = sec.get(_d('QmxvY2tTdGF0ZXM='), [])
            palette = sec.get(_d('UGFsZXR0ZQ=='), [])
            if not palette:
                continue
            bits = max(4, (len(palette) - 1).bit_length())
            longs = states if isinstance(states, list) else []
            if not longs:
                continue
            mask = (1 << bits) - 1
            for y in range(16):
                for z in range(16):
                    for x in range(16):
                        idx = (y * 16 + z) * 16 + x
                        bit_off = idx * bits
                        arr_off = bit_off // 64
                        bit_in = bit_off % 64
                        val = 0
                        remaining = bits
                        cur = arr_off
                        boff = bit_in
                        while remaining > 0:
                            take = min(remaining, 64 - boff)
                            chunk = longs[cur] >> boff & (1 << take) - 1
                            val |= chunk << bits - remaining
                            remaining -= take
                            cur += 1
                            boff = 0
                        if val < 0 or val >= len(palette):
                            continue
                        pal = palette[val]
                        name = pal.get(_d('TmFtZQ=='), '') if isinstance(pal, dict) else ''
                        if name and name != _d('bWluZWNyYWZ0OmFpcg=='):
                            blocks.append((cx * 16 + x, sy * 16 + y, cz * 16 + z, name))
        return blocks
    except Exception:
        return []

def _z05(region_bytes):
    _d('IC5tY2EgIFsod3gsd3ksd3osbmFtZSld')
    blocks = []
    for cx in range(32):
        for cz in range(32):
            off = (cx + cz * 32) * 4
            loc = struct.unpack(_d('Pkk='), region_bytes[off:off + 4])[0]
            sector = loc >> 8 & 16777215
            if sector == 0:
                continue
            base = sector * 4096
            length = struct.unpack(_d('Pkk='), region_bytes[base:base + 4])[0]
            comp = region_bytes[base + 4]
            chunk = region_bytes[base + 5:base + 4 + length]
            if comp == 1:
                chunk = gzip.decompress(chunk)
            elif comp == 2:
                chunk = zlib.decompress(chunk)
            blocks.extend(_z14(chunk))
    return blocks

def _z02(raw):
    _d('IFpJUCAgc2NoZW1hdGljIChNQ0VkaXQvQXhpb206IHNjaGVtYXRpYy5kYXQgKyByZWdpb24vKi5tY2Ep')
    z = zipfile.ZipFile(io.BytesIO(raw))
    names = z.namelist()
    width = height = length = 0
    if _d('c2NoZW1hdGljLmRhdA==') in names:
        sd = z.read(_d('c2NoZW1hdGljLmRhdA=='))
        try:
            sd = _z13(sd)
            meta = _z08(sd).read_root()
            width = meta.get(_d('V2lkdGg='), 0)
            height = meta.get(_d('SGVpZ2h0'), 0)
            length = meta.get(_d('TGVuZ3Ro'), 0)
        except Exception:
            pass
    region_files = [n for n in names if n.endswith(_d('Lm1jYQ=='))]
    if not region_files:
        raise ValueError(_d('WklQICAubWNhIA=='))
    print(f"{_d('ICBaSVAvTUNFZGl0ICAoIA==')}{len(region_files)}{_d('ICk=')}")
    all_blocks = []
    min_x = min_z = None
    for rf in region_files:
        rb = z.read(rf)
        sec_blocks = _z05(rb)
        for (wx, wy, wz, name) in sec_blocks:
            if min_x is None or wx < min_x:
                min_x = wx
            if min_z is None or wz < min_z:
                min_z = wz
        all_blocks.extend(sec_blocks)
    blocks = []
    for (wx, wy, wz, name) in all_blocks:
        blocks.append({_d('eA=='): wx - (min_x or 0), _d('eQ=='): wy, _d('eg=='): wz - (min_z or 0), _d('aWQ='): name if name.startswith(_d('bWluZWNyYWZ0Og==')) else f"{_d('bWluZWNyYWZ0Og==')}{name}"})
    if not width or not length:
        max_x = max((b[_d('eA==')] for b in blocks), default=0)
        max_z = max((b[_d('eg==')] for b in blocks), default=0)
        width = max_x + 1
        length = max_z + 1
    if not height:
        height = max((b[_d('eQ==')] for b in blocks), default=0) + 1
    return (blocks, width, height, length)

def _z19(file_path):
    _d('IC5zY2hlbWF0aWMgICgsICwgLCApCgogICAgOgogICAgICAxLiAgV29ybGRFZGl0ICguc2NoZW1hdGljLCBHWklQLCBCbG9ja3MrRGF0YSAgKyBudW1lcmljIElEKQogICAgICAyLiAgV29ybGRFZGl0ICguc2NoZW1hdGljLCBHWklQLCBQYWxldHRlICsgQmxvY2tEYXRhICkKICAgICAgMy4gTUNFZGl0L0F4aW9tIChaSVAsIHNjaGVtYXRpYy5kYXQgKyByZWdpb24vKi5tY2EgQW52aWwgKQogICAg')
    print(_d('6K+75Y+W5paH5Lu2Li4u'), flush=True)
    with open(file_path, _d('cmI=')) as f:
        raw_data = f.read()
    print(f"{_d('ICAg5paH5Lu25aSn5bCPOiA=')}{len(raw_data):,}{_d('IOWtl+iKgg==')}", flush=True)
    if raw_data[:2] == b'PK':
        return _z02(raw_data)
    try:
        data = _z13(raw_data)
        root = _z08(data).read_root()
    except (ValueError, struct.error) as e:
        raise ValueError(f"{_d('5peg5rOV6Kej5p6QIC5zY2hlbWF0aWMg5paH5Lu277yI5LiN5piv5pyJ5pWI55qEIE5CVCDmoLzlvI/vvIk6IA==')}{e}")
    width = root.get(_d('V2lkdGg='), 0) or 0
    height = root.get(_d('SGVpZ2h0'), 0) or 0
    length = root.get(_d('TGVuZ3Ro'), 0) or 0
    print(f"{_d('IFsyLzRdIOWwuuWvuDog')}{width}{_d('IMOXIA==')}{height}{_d('IMOXIA==')}{length}", flush=True)
    blocks_raw = root.get(_d('QmxvY2tz'), b'')
    data_raw = root.get(_d('RGF0YQ=='), b'')
    palette = root.get(_d('UGFsZXR0ZQ=='), {})
    block_data = root.get(_d('QmxvY2tEYXRh'), [])
    blocks = []
    if palette and block_data:
        print(_d('IFszLzRdIOino+aekCBQYWxldHRlICsgQmxvY2tEYXRhIA=='), flush=True)
        palette_list = [''] * (max(palette.values(), default=-1) + 1)
        for (name, idx) in palette.items():
            if 0 <= idx < len(palette_list):
                palette_list[idx] = name
        block_ids = []
        i = 0
        total = width * height * length
        while i < len(block_data) and len(block_ids) < total:
            (value, i) = _z22(block_data, i)
            name = palette_list[value] if value < len(palette_list) else ''
            block_ids.append(name)
        idx = 0
        for y in range(height):
            for z in range(length):
                for x in range(width):
                    name = block_ids[idx] if idx < len(block_ids) else ''
                    idx += 1
                    if name and name != _d('bWluZWNyYWZ0OmFpcg=='):
                        blocks.append({_d('eA=='): x, _d('eQ=='): y, _d('eg=='): z, _d('aWQ='): name})
    else:
        print(_d('IFszLzRdIOino+aekCBCbG9ja3MgKyBEYXRhIA=='), flush=True)
        n = width * height * length
        for idx in range(n):
            bid = blocks_raw[idx] if idx < len(blocks_raw) else 0
            if bid == 0:
                continue
            d = data_raw[idx] if idx < len(data_raw) else 0
            name = _z17(bid, d)
            if name is None:
                continue
            name = _z09(name, bid, d)
            y = idx // (length * width)
            rem = idx % (length * width)
            z = rem // width
            x = rem % width
            blocks.append({_d('eA=='): x, _d('eQ=='): y, _d('eg=='): z, _d('aWQ='): name})
    print(f"{_d('IFs0LzRdIOaWueWdl+aVsDog')}{len(blocks):,}{_d('IA==')}", flush=True)
    return (blocks, width, height, length)

def _z06(file_path):
    _d('6Kej5p6QIC5saXRlbWF0aWMg5paH5Lu2IChMaXRlbWF0aWNhIOaooee7hOagvOW8jyk=')
    print(_d('6K+75Y+WIC5saXRlbWF0aWMg5paH5Lu2Li4u'), flush=True)
    with open(file_path, _d('cmI=')) as f:
        raw = f.read()
    print(f"{_d('ICAg5paH5Lu25aSn5bCPOiA=')}{len(raw):,}{_d('IOWtl+iKgg==')}", flush=True)
    data = _z13(raw)
    root = _z08(data).read_root()
    regions = root.get(_d('UmVnaW9ucw=='), {}) or {}
    if not regions and _d('TWluZWNyYWZ0') in root:
        mc = root[_d('TWluZWNyYWZ0')]
        if isinstance(mc, dict):
            regions = mc.get(_d('UmVnaW9ucw=='), {}) or {}
    if not regions:
        if isinstance(root.get(_d('UmVnaW9ucw==')), list):
            regions = {f"{_d('cmVnaW9uXw==')}{i}": r for (i, r) in enumerate(root[_d('UmVnaW9ucw==')])}
        if not regions:
            raise ValueError(f"{_d('5pyq5om+5YiwIFJlZ2lvbnPvvIzmlofku7bmoLnplK46IA==')}{list(root.keys())}")

    def _extract_xyz(value):
        _d('5LuOIGxpc3QgW3gseSx6XSDmiJYgZGljdCB7eDoseTosejp9IOaPkOWPliB4LHkseiDkuInlhYPnu4Q=')
        if isinstance(value, dict):
            return (int(value.get(_d('eA=='), 0)), int(value.get(_d('eQ=='), 0)), int(value.get(_d('eg=='), 0)))
        elif isinstance(value, (list, tuple)):
            return (int(value[0]), int(value[1]), int(value[2]))
        raise ValueError(f"{_d('5peg5rOV6Kej5p6QeHl6OiA=')}{type(value)}")
    blocks = []
    min_x = min_y = min_z = float(_d('aW5m'))
    max_x = max_y = max_z = float(_d('LWluZg=='))
    for (rname, region) in regions.items():
        if not isinstance(region, dict):
            continue
        pos_raw = region.get(_d('UG9zaXRpb24='), [0, 0, 0])
        size_raw = region.get(_d('U2l6ZQ=='), [0, 0, 0])
        palette_raw = region.get(_d('QmxvY2tTdGF0ZVBhbGV0dGU='), [])
        states_raw = region.get(_d('QmxvY2tTdGF0ZXM='), [])
        if not size_raw or not palette_raw:
            continue
        try:
            (sx, sy, sz) = _extract_xyz(size_raw)
            (sx, sy, sz) = (abs(sx), abs(sy), abs(sz))
            (rx, ry, rz) = _extract_xyz(pos_raw)
        except (ValueError, TypeError):
            continue
        psize = len(palette_raw)
        bits = max(2, (psize - 1).bit_length())
        mask = (1 << bits) - 1
        total = sx * sy * sz
        print(f"{_d('ICAg5Yy65Z+fICc=')}{rname}{_d('Jzog')}{sx}{_d('eA==')}{sy}{_d('eA==')}{sz}{_d('LCDosIPoibLmnb89')}{psize}{_d('LCDlgY/np7s9KA==')}{rx}{_d('LA==')}{ry}{_d('LA==')}{rz}{_d('KQ==')}", flush=True)
        idx = 0
        for by in range(sy):
            for bz in range(sz):
                for bx in range(sx):
                    bit_offset = idx * bits
                    long_idx = bit_offset // 64
                    bit_shift = bit_offset % 64
                    val = 0
                    if long_idx < len(states_raw):
                        v = states_raw[long_idx] & 18446744073709551615
                        val = v >> bit_shift & mask
                        if bit_shift + bits > 64 and long_idx + 1 < len(states_raw):
                            v2 = states_raw[long_idx + 1] & 18446744073709551615
                            val |= v2 << 64 - bit_shift & mask
                    idx += 1
                    if val >= psize:
                        continue
                    entry = palette_raw[val]
                    name = entry.get(_d('TmFtZQ=='), '') if isinstance(entry, dict) else ''
                    if not name or name == _d('bWluZWNyYWZ0OmFpcg=='):
                        continue
                    if isinstance(entry, dict):
                        props = entry.get(_d('UHJvcGVydGllcw=='))
                        if props:
                            state_str = _d('LA==').join((f"{k}{_d('PQ==')}{v}" for (k, v) in props.items()))
                            name = f"{name}{_d('Ww==')}{state_str}{_d('XQ==')}"
                    wx = rx + bx
                    wy = ry + by
                    wz = rz + bz
                    blocks.append({_d('eA=='): wx, _d('eQ=='): wy, _d('eg=='): wz, _d('aWQ='): name})
                    min_x = min(min_x, wx)
                    max_x = max(max_x, wx)
                    min_y = min(min_y, wy)
                    max_y = max(max_y, wy)
                    min_z = min(min_z, wz)
                    max_z = max(max_z, wz)
    if not blocks:
        raise ValueError(_d('5pyq5om+5Yiw5Lu75L2V5pa55Z2X'))
    bw = max_x - min_x + 1
    bh = max_y - min_y + 1
    bl = max_z - min_z + 1
    for b in blocks:
        b[_d('eA==')] -= min_x
        b[_d('eQ==')] -= min_y
        b[_d('eg==')] -= min_z
    print(f"{_d('ICAg5pa55Z2X5pWwOiA=')}{len(blocks):,}{_d('LCDlsLrlr7g6IA==')}{bw}{_d('eA==')}{bh}{_d('eA==')}{bl}", flush=True)
    return (blocks, bw, bh, bl)

def _z21(file_path):
    _d('IC50eHQgIHNldGJsb2NrL2ZpbGwgLCAgKCwgLCAsICkKCiAgICA6CiAgICAgIHNldGJsb2NrIHggeSB6IGJsb2NrX25hbWUKICAgICAgZmlsbCB4MSB5MSB6MSB4MiB5MiB6MiBibG9ja19uYW1lCiAgICAgICMgCiAgICA=')
    blocks = []
    min_x = min_y = min_z = float(_d('aW5m'))
    max_x = max_y = max_z = float(_d('LWluZg=='))
    with open(file_path, _d('cg=='), encoding=_d('dXRmLTg=')) as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith(_d('Iw==')):
                continue
            parts = line.split()
            if not parts:
                continue
            cmd = parts[0].lower()
            try:
                if cmd == _d('c2V0YmxvY2s=') and len(parts) >= 5:
                    (x, y, z) = (int(parts[1]), int(parts[2]), int(parts[3]))
                    bid = parts[4]
                    blocks.append({_d('eA=='): x, _d('eQ=='): y, _d('eg=='): z, _d('aWQ='): bid})
                    (min_x, max_x) = (min(min_x, x), max(max_x, x))
                    (min_y, max_y) = (min(min_y, y), max(max_y, y))
                    (min_z, max_z) = (min(min_z, z), max(max_z, z))
                elif cmd == _d('ZmlsbA==') and len(parts) >= 7:
                    (x1, y1, z1) = (int(parts[1]), int(parts[2]), int(parts[3]))
                    (x2, y2, z2) = (int(parts[4]), int(parts[5]), int(parts[6]))
                    bid = parts[7]
                    for x in range(min(x1, x2), max(x1, x2) + 1):
                        for y in range(min(y1, y2), max(y1, y2) + 1):
                            for z in range(min(z1, z2), max(z1, z2) + 1):
                                blocks.append({_d('eA=='): x, _d('eQ=='): y, _d('eg=='): z, _d('aWQ='): bid})
                    min_x = min(min_x, x1, x2)
                    max_x = max(max_x, x1, x2)
                    min_y = min(min_y, y1, y2)
                    max_y = max(max_y, y1, y2)
                    min_z = min(min_z, z1, z2)
                    max_z = max(max_z, z1, z2)
            except (ValueError, IndexError):
                continue
    if not blocks:
        print(_d('ICBzZXRibG9jay9maWxsIA=='))
        return ([], 0, 0, 0)
    width = max_x - min_x + 1
    height = max_y - min_y + 1
    length = max_z - min_z + 1
    for b in blocks:
        b[_d('eA==')] -= min_x
        b[_d('eQ==')] -= min_y
        b[_d('eg==')] -= min_z
    print(f"{_d('IDog')}{width}{_d('IMOXIA==')}{height}{_d('IMOXIA==')}{length}")
    print(f"{_d('IDog')}{len(blocks)}{_d('IA==')}")
    return (blocks, width, height, length)

def parse_building(file_path):
    """"""
    ext = Path(file_path).suffix.lower()
    if ext == _d('LnR4dA=='):
        return _z21(file_path)
    elif ext == _d('LmxpdGVtYXRpYw=='):
        return _z06(file_path)
    else:
        return _z19(file_path)
_z03 = {_d('bWluZWNyYWZ0OnN0b25l'): _d('c3RvbmU='), _d('bWluZWNyYWZ0OmdyYW5pdGU='): _d('Z3Jhbml0ZQ=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2dyYW5pdGU='): _d('Z3Jhbml0ZSAx'), _d('bWluZWNyYWZ0OmRpb3JpdGU='): _d('ZGlvcml0ZQ=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2Rpb3JpdGU='): _d('ZGlvcml0ZSAx'), _d('bWluZWNyYWZ0OmFuZGVzaXRl'): _d('YW5kZXNpdGU='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2FuZGVzaXRl'): _d('YW5kZXNpdGUgMQ=='), _d('bWluZWNyYWZ0OmNvYmJsZXN0b25l'): _d('Y29iYmxlc3RvbmU='), _d('bWluZWNyYWZ0OmJlZHJvY2s='): _d('YmVkcm9jaw=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZQ=='): _d('ZGVlcHNsYXRl'), _d('bWluZWNyYWZ0OmNvYmJsZWRfZGVlcHNsYXRl'): _d('Y29iYmxlZF9kZWVwc2xhdGU='), _d('bWluZWNyYWZ0OnR1ZmY='): _d('dHVmZg=='), _d('bWluZWNyYWZ0OmNhbGNpdGU='): _d('Y2FsY2l0ZQ=='), _d('bWluZWNyYWZ0OmRyaXBzdG9uZV9ibG9jaw=='): _d('ZHJpcHN0b25lX2Jsb2Nr'), _d('bWluZWNyYWZ0OmRpcnQ='): _d('ZGlydA=='), _d('bWluZWNyYWZ0OmdyYXNzX2Jsb2Nr'): _d('Z3Jhc3M='), _d('bWluZWNyYWZ0OmNvYXJzZV9kaXJ0'): _d('ZGlydCAx'), _d('bWluZWNyYWZ0OnBvZHpvbA=='): _d('cG9kem9s'), _d('bWluZWNyYWZ0Om15Y2VsaXVt'): _d('bXljZWxpdW0='), _d('bWluZWNyYWZ0Om1vc3NfYmxvY2s='): _d('bW9zc19ibG9jaw=='), _d('bWluZWNyYWZ0OnNhbmQ='): _d('c2FuZA=='), _d('bWluZWNyYWZ0OnJlZF9zYW5k'): _d('c2FuZCAx'), _d('bWluZWNyYWZ0OmdyYXZlbA=='): _d('Z3JhdmVs'), _d('bWluZWNyYWZ0OmNsYXk='): _d('Y2xheQ=='), _d('bWluZWNyYWZ0OmNvYWxfb3Jl'): _d('Y29hbF9vcmU='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9jb2FsX29yZQ=='): _d('ZGVlcHNsYXRlX2NvYWxfb3Jl'), _d('bWluZWNyYWZ0Omlyb25fb3Jl'): _d('aXJvbl9vcmU='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9pcm9uX29yZQ=='): _d('ZGVlcHNsYXRlX2lyb25fb3Jl'), _d('bWluZWNyYWZ0OmdvbGRfb3Jl'): _d('Z29sZF9vcmU='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9nb2xkX29yZQ=='): _d('ZGVlcHNsYXRlX2dvbGRfb3Jl'), _d('bWluZWNyYWZ0OmNvcHBlcl9vcmU='): _d('Y29wcGVyX29yZQ=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9jb3BwZXJfb3Jl'): _d('ZGVlcHNsYXRlX2NvcHBlcl9vcmU='), _d('bWluZWNyYWZ0OnJlZHN0b25lX29yZQ=='): _d('cmVkc3RvbmVfb3Jl'), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9yZWRzdG9uZV9vcmU='): _d('ZGVlcHNsYXRlX3JlZHN0b25lX29yZQ=='), _d('bWluZWNyYWZ0OmVtZXJhbGRfb3Jl'): _d('ZW1lcmFsZF9vcmU='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9lbWVyYWxkX29yZQ=='): _d('ZGVlcHNsYXRlX2VtZXJhbGRfb3Jl'), _d('bWluZWNyYWZ0OmxhcGlzX29yZQ=='): _d('bGFwaXNfb3Jl'), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9sYXBpc19vcmU='): _d('ZGVlcHNsYXRlX2xhcGlzX29yZQ=='), _d('bWluZWNyYWZ0OmRpYW1vbmRfb3Jl'): _d('ZGlhbW9uZF9vcmU='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9kaWFtb25kX29yZQ=='): _d('ZGVlcHNsYXRlX2RpYW1vbmRfb3Jl'), _d('bWluZWNyYWZ0Om5ldGhlcl9xdWFydHpfb3Jl'): _d('cXVhcnR6X29yZQ=='), _d('bWluZWNyYWZ0Om5ldGhlcl9nb2xkX29yZQ=='): _d('bmV0aGVyX2dvbGRfb3Jl'), _d('bWluZWNyYWZ0Om9ha19sb2c='): _d('b2FrX2xvZw=='), _d('bWluZWNyYWZ0OnNwcnVjZV9sb2c='): _d('c3BydWNlX2xvZw=='), _d('bWluZWNyYWZ0OmJpcmNoX2xvZw=='): _d('YmlyY2hfbG9n'), _d('bWluZWNyYWZ0Omp1bmdsZV9sb2c='): _d('anVuZ2xlX2xvZw=='), _d('bWluZWNyYWZ0OmFjYWNpYV9sb2c='): _d('YWNhY2lhX2xvZw=='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2xvZw=='): _d('ZGFya19vYWtfbG9n'), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2xvZw=='): _d('bWFuZ3JvdmVfbG9n'), _d('bWluZWNyYWZ0OmNoZXJyeV9sb2c='): _d('Y2hlcnJ5X2xvZw=='), _d('bWluZWNyYWZ0OmNyaW1zb25fc3RlbQ=='): _d('Y3JpbXNvbl9zdGVt'), _d('bWluZWNyYWZ0OndhcnBlZF9zdGVt'): _d('d2FycGVkX3N0ZW0='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX29ha19sb2c='): _d('c3RyaXBwZWRfb2FrX2xvZw=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX3NwcnVjZV9sb2c='): _d('c3RyaXBwZWRfc3BydWNlX2xvZw=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2JpcmNoX2xvZw=='): _d('c3RyaXBwZWRfYmlyY2hfbG9n'), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2p1bmdsZV9sb2c='): _d('c3RyaXBwZWRfanVuZ2xlX2xvZw=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2FjYWNpYV9sb2c='): _d('c3RyaXBwZWRfYWNhY2lhX2xvZw=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2Rhcmtfb2FrX2xvZw=='): _d('c3RyaXBwZWRfZGFya19vYWtfbG9n'), _d('bWluZWNyYWZ0OnN0cmlwcGVkX21hbmdyb3ZlX2xvZw=='): _d('c3RyaXBwZWRfbWFuZ3JvdmVfbG9n'), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2NoZXJyeV9sb2c='): _d('c3RyaXBwZWRfY2hlcnJ5X2xvZw=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2NyaW1zb25fc3RlbQ=='): _d('c3RyaXBwZWRfY3JpbXNvbl9zdGVt'), _d('bWluZWNyYWZ0OnN0cmlwcGVkX3dhcnBlZF9zdGVt'): _d('c3RyaXBwZWRfd2FycGVkX3N0ZW0='), _d('bWluZWNyYWZ0Om9ha19wbGFua3M='): _d('cGxhbmtz'), _d('bWluZWNyYWZ0OnNwcnVjZV9wbGFua3M='): _d('cGxhbmtzIDE='), _d('bWluZWNyYWZ0OmJpcmNoX3BsYW5rcw=='): _d('cGxhbmtzIDI='), _d('bWluZWNyYWZ0Omp1bmdsZV9wbGFua3M='): _d('cGxhbmtzIDM='), _d('bWluZWNyYWZ0OmFjYWNpYV9wbGFua3M='): _d('cGxhbmtzIDQ='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3BsYW5rcw=='): _d('cGxhbmtzIDU='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3BsYW5rcw=='): _d('cGxhbmtzIDY='), _d('bWluZWNyYWZ0OmNoZXJyeV9wbGFua3M='): _d('cGxhbmtzIDc='), _d('bWluZWNyYWZ0OmNyaW1zb25fcGxhbmtz'): _d('Y3JpbXNvbl9wbGFua3M='), _d('bWluZWNyYWZ0OndhcnBlZF9wbGFua3M='): _d('d2FycGVkX3BsYW5rcw=='), _d('bWluZWNyYWZ0Om9ha19sZWF2ZXM='): _d('b2FrX2xlYXZlcw=='), _d('bWluZWNyYWZ0OnNwcnVjZV9sZWF2ZXM='): _d('c3BydWNlX2xlYXZlcw=='), _d('bWluZWNyYWZ0OmJpcmNoX2xlYXZlcw=='): _d('YmlyY2hfbGVhdmVz'), _d('bWluZWNyYWZ0Omp1bmdsZV9sZWF2ZXM='): _d('anVuZ2xlX2xlYXZlcw=='), _d('bWluZWNyYWZ0OmFjYWNpYV9sZWF2ZXM='): _d('YWNhY2lhX2xlYXZlcw=='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2xlYXZlcw=='): _d('ZGFya19vYWtfbGVhdmVz'), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2xlYXZlcw=='): _d('bWFuZ3JvdmVfbGVhdmVz'), _d('bWluZWNyYWZ0OmNoZXJyeV9sZWF2ZXM='): _d('Y2hlcnJ5X2xlYXZlcw=='), _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrcw=='): _d('c3RvbmVfYnJpY2tz'), _d('bWluZWNyYWZ0Om1vc3N5X3N0b25lX2JyaWNrcw=='): _d('bW9zc3lfc3RvbmVfYnJpY2tz'), _d('bWluZWNyYWZ0OmNyYWNrZWRfc3RvbmVfYnJpY2tz'): _d('Y3JhY2tlZF9zdG9uZV9icmlja3M='), _d('bWluZWNyYWZ0OmNoaXNlbGVkX3N0b25lX2JyaWNrcw=='): _d('Y2hpc2VsZWRfc3RvbmVfYnJpY2tz'), _d('bWluZWNyYWZ0OmJyaWNrcw=='): _d('YnJpY2tfYmxvY2s='), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja3M='): _d('bmV0aGVyX2JyaWNr'), _d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2tz'): _d('cmVkX25ldGhlcl9icmljaw=='), _d('bWluZWNyYWZ0OmVuZF9zdG9uZV9icmlja3M='): _d('ZW5kX3N0b25lX2JyaWNrcw=='), _d('bWluZWNyYWZ0OmdsYXNz'): _d('Z2xhc3M='), _d('bWluZWNyYWZ0OmdsYXNzX3BhbmU='): _d('Z2xhc3NfcGFuZQ=='), _d('bWluZWNyYWZ0OndoaXRlX3N0YWluZWRfZ2xhc3M='): _d('d2hpdGVfc3RhaW5lZF9nbGFzcw=='), _d('bWluZWNyYWZ0Om9yYW5nZV9zdGFpbmVkX2dsYXNz'): _d('b3JhbmdlX3N0YWluZWRfZ2xhc3M='), _d('bWluZWNyYWZ0Om1hZ2VudGFfc3RhaW5lZF9nbGFzcw=='): _d('bWFnZW50YV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfc3RhaW5lZF9nbGFzcw=='): _d('bGlnaHRfYmx1ZV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OnllbGxvd19zdGFpbmVkX2dsYXNz'): _d('eWVsbG93X3N0YWluZWRfZ2xhc3M='), _d('bWluZWNyYWZ0OmxpbWVfc3RhaW5lZF9nbGFzcw=='): _d('bGltZV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OnBpbmtfc3RhaW5lZF9nbGFzcw=='): _d('cGlua19zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OmdyYXlfc3RhaW5lZF9nbGFzcw=='): _d('Z3JheV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfc3RhaW5lZF9nbGFzcw=='): _d('bGlnaHRfZ3JheV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OmN5YW5fc3RhaW5lZF9nbGFzcw=='): _d('Y3lhbl9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OnB1cnBsZV9zdGFpbmVkX2dsYXNz'): _d('cHVycGxlX3N0YWluZWRfZ2xhc3M='), _d('bWluZWNyYWZ0OmJsdWVfc3RhaW5lZF9nbGFzcw=='): _d('Ymx1ZV9zdGFpbmVkX2dsYXNz'), _d('bWluZWNyYWZ0OmJyb3duX3N0YWluZWRfZ2xhc3M='): _d('YnJvd25fc3RhaW5lZF9nbGFzcw=='), _d('bWluZWNyYWZ0OmdyZWVuX3N0YWluZWRfZ2xhc3M='): _d('Z3JlZW5fc3RhaW5lZF9nbGFzcw=='), _d('bWluZWNyYWZ0OnJlZF9zdGFpbmVkX2dsYXNz'): _d('cmVkX3N0YWluZWRfZ2xhc3M='), _d('bWluZWNyYWZ0OmJsYWNrX3N0YWluZWRfZ2xhc3M='): _d('YmxhY2tfc3RhaW5lZF9nbGFzcw=='), _d('bWluZWNyYWZ0OndoaXRlX3dvb2w='): _d('d29vbA=='), _d('bWluZWNyYWZ0Om9yYW5nZV93b29s'): _d('d29vbCAx'), _d('bWluZWNyYWZ0Om1hZ2VudGFfd29vbA=='): _d('d29vbCAy'), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfd29vbA=='): _d('d29vbCAz'), _d('bWluZWNyYWZ0OnllbGxvd193b29s'): _d('d29vbCA0'), _d('bWluZWNyYWZ0OmxpbWVfd29vbA=='): _d('d29vbCA1'), _d('bWluZWNyYWZ0OnBpbmtfd29vbA=='): _d('d29vbCA2'), _d('bWluZWNyYWZ0OmdyYXlfd29vbA=='): _d('d29vbCA3'), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfd29vbA=='): _d('d29vbCA4'), _d('bWluZWNyYWZ0OmN5YW5fd29vbA=='): _d('d29vbCA5'), _d('bWluZWNyYWZ0OnB1cnBsZV93b29s'): _d('d29vbCAxMA=='), _d('bWluZWNyYWZ0OmJsdWVfd29vbA=='): _d('d29vbCAxMQ=='), _d('bWluZWNyYWZ0OmJyb3duX3dvb2w='): _d('d29vbCAxMg=='), _d('bWluZWNyYWZ0OmdyZWVuX3dvb2w='): _d('d29vbCAxMw=='), _d('bWluZWNyYWZ0OnJlZF93b29s'): _d('d29vbCAxNA=='), _d('bWluZWNyYWZ0OmJsYWNrX3dvb2w='): _d('d29vbCAxNQ=='), _d('bWluZWNyYWZ0OmNvYWxfYmxvY2s='): _d('Y29hbF9ibG9jaw=='), _d('bWluZWNyYWZ0Omlyb25fYmxvY2s='): _d('aXJvbl9ibG9jaw=='), _d('bWluZWNyYWZ0OmdvbGRfYmxvY2s='): _d('Z29sZF9ibG9jaw=='), _d('bWluZWNyYWZ0OmRpYW1vbmRfYmxvY2s='): _d('ZGlhbW9uZF9ibG9jaw=='), _d('bWluZWNyYWZ0OmVtZXJhbGRfYmxvY2s='): _d('ZW1lcmFsZF9ibG9jaw=='), _d('bWluZWNyYWZ0OnJlZHN0b25lX2Jsb2Nr'): _d('cmVkc3RvbmVfYmxvY2s='), _d('bWluZWNyYWZ0OmxhcGlzX2Jsb2Nr'): _d('bGFwaXNfYmxvY2s='), _d('bWluZWNyYWZ0OmNvcHBlcl9ibG9jaw=='): _d('Y29wcGVyX2Jsb2Nr'), _d('bWluZWNyYWZ0OmV4cG9zZWRfY29wcGVy'): _d('ZXhwb3NlZF9jb3BwZXI='), _d('bWluZWNyYWZ0OndlYXRoZXJlZF9jb3BwZXI='): _d('d2VhdGhlcmVkX2NvcHBlcg=='), _d('bWluZWNyYWZ0Om94aWRpemVkX2NvcHBlcg=='): _d('b3hpZGl6ZWRfY29wcGVy'), _d('bWluZWNyYWZ0OmN1dF9jb3BwZXI='): _d('Y3V0X2NvcHBlcg=='), _d('bWluZWNyYWZ0OmV4cG9zZWRfY3V0X2NvcHBlcg=='): _d('ZXhwb3NlZF9jdXRfY29wcGVy'), _d('bWluZWNyYWZ0OndlYXRoZXJlZF9jdXRfY29wcGVy'): _d('d2VhdGhlcmVkX2N1dF9jb3BwZXI='), _d('bWluZWNyYWZ0Om94aWRpemVkX2N1dF9jb3BwZXI='): _d('b3hpZGl6ZWRfY3V0X2NvcHBlcg=='), _d('bWluZWNyYWZ0Om5ldGhlcnJhY2s='): _d('bmV0aGVycmFjaw=='), _d('bWluZWNyYWZ0OnNvdWxfc2FuZA=='): _d('c291bF9zYW5k'), _d('bWluZWNyYWZ0OnNvdWxfc29pbA=='): _d('c291bF9zb2ls'), _d('bWluZWNyYWZ0OmJhc2FsdA=='): _d('YmFzYWx0'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdA=='): _d('cG9saXNoZWRfYmFzYWx0'), _d('bWluZWNyYWZ0OmJsYWNrc3RvbmU='): _d('YmxhY2tzdG9uZQ=='), _d('bWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25l'): _d('Z2lsZGVkX2JsYWNrc3RvbmU='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmU='): _d('cG9saXNoZWRfYmxhY2tzdG9uZQ=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnJpY2tz'): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9icmlja3M='), _d('bWluZWNyYWZ0OmNyYWNrZWRfcG9saXNoZWRfYmxhY2tzdG9uZV9icmlja3M='): _d('Y3JhY2tlZF9wb2xpc2hlZF9ibGFja3N0b25lX2JyaWNrcw=='), _d('bWluZWNyYWZ0OmNoaXNlbGVkX3BvbGlzaGVkX2JsYWNrc3RvbmU='): _d('Y2hpc2VsZWRfcG9saXNoZWRfYmxhY2tzdG9uZQ=='), _d('bWluZWNyYWZ0Om1hZ21hX2Jsb2Nr'): _d('bWFnbWE='), _d('bWluZWNyYWZ0Omdsb3dzdG9uZQ=='): _d('Z2xvd3N0b25l'), _d('bWluZWNyYWZ0OnNocm9vbWxpZ2h0'): _d('c2hyb29tbGlnaHQ='), _d('bWluZWNyYWZ0OmVuZF9zdG9uZQ=='): _d('ZW5kX3N0b25l'), _d('bWluZWNyYWZ0OnB1cnB1cl9ibG9jaw=='): _d('cHVycHVyX2Jsb2Nr'), _d('bWluZWNyYWZ0OnB1cnB1cl9waWxsYXI='): _d('cHVycHVyX3BpbGxhcg=='), _d('bWluZWNyYWZ0OnB1cnB1cl9zdGFpcnM='): _d('cHVycHVyX3N0YWlycw=='), _d('bWluZWNyYWZ0OnB1cnB1cl9zbGFi'): _d('cHVycHVyX3NsYWI='), _d('bWluZWNyYWZ0OndhdGVy'): _d('d2F0ZXI='), _d('bWluZWNyYWZ0OmxhdmE='): _d('bGF2YQ=='), _d('bWluZWNyYWZ0OmljZQ=='): _d('aWNl'), _d('bWluZWNyYWZ0OnBhY2tlZF9pY2U='): _d('cGFja2VkX2ljZQ=='), _d('bWluZWNyYWZ0OmJsdWVfaWNl'): _d('Ymx1ZV9pY2U='), _d('bWluZWNyYWZ0OnNub3c='): _d('c25vdw=='), _d('bWluZWNyYWZ0OnNub3dfYmxvY2s='): _d('c25vd19sYXllcg=='), _d('bWluZWNyYWZ0Om9ic2lkaWFu'): _d('b2JzaWRpYW4='), _d('bWluZWNyYWZ0OmNyeWluZ19vYnNpZGlhbg=='): _d('Y3J5aW5nX29ic2lkaWFu'), _d('bWluZWNyYWZ0OnNwb25nZQ=='): _d('c3Bvbmdl'), _d('bWluZWNyYWZ0OndldF9zcG9uZ2U='): _d('c3BvbmdlIDE='), _d('bWluZWNyYWZ0OnNsaW1lX2Jsb2Nr'): _d('c2xpbWU='), _d('bWluZWNyYWZ0OmhvbmV5X2Jsb2Nr'): _d('aG9uZXlfYmxvY2s='), _d('bWluZWNyYWZ0OmJvbmVfYmxvY2s='): _d('Ym9uZV9ibG9jaw=='), _d('bWluZWNyYWZ0OnF1YXJ0el9ibG9jaw=='): _d('cXVhcnR6X2Jsb2Nr'), _d('bWluZWNyYWZ0OnF1YXJ0el9waWxsYXI='): _d('cXVhcnR6X3BpbGxhcg=='), _d('bWluZWNyYWZ0OmNoaXNlbGVkX3F1YXJ0eg=='): _d('Y2hpc2VsZWRfcXVhcnR6X2Jsb2Nr'), _d('bWluZWNyYWZ0OnRlcnJhY290dGE='): _d('dGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OndoaXRlX3RlcnJhY290dGE='): _d('d2hpdGVfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0Om9yYW5nZV90ZXJyYWNvdHRh'): _d('b3JhbmdlX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0Om1hZ2VudGFfdGVycmFjb3R0YQ=='): _d('bWFnZW50YV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfdGVycmFjb3R0YQ=='): _d('bGlnaHRfYmx1ZV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OnllbGxvd190ZXJyYWNvdHRh'): _d('eWVsbG93X3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OmxpbWVfdGVycmFjb3R0YQ=='): _d('bGltZV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OnBpbmtfdGVycmFjb3R0YQ=='): _d('cGlua190ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmdyYXlfdGVycmFjb3R0YQ=='): _d('Z3JheV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfdGVycmFjb3R0YQ=='): _d('bGlnaHRfZ3JheV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmN5YW5fdGVycmFjb3R0YQ=='): _d('Y3lhbl90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OnB1cnBsZV90ZXJyYWNvdHRh'): _d('cHVycGxlX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OmJsdWVfdGVycmFjb3R0YQ=='): _d('Ymx1ZV90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmJyb3duX3RlcnJhY290dGE='): _d('YnJvd25fdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmdyZWVuX3RlcnJhY290dGE='): _d('Z3JlZW5fdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OnJlZF90ZXJyYWNvdHRh'): _d('cmVkX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OmJsYWNrX3RlcnJhY290dGE='): _d('YmxhY2tfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmNvbmNyZXRl'): _d('Y29uY3JldGU='), _d('bWluZWNyYWZ0OndoaXRlX2NvbmNyZXRl'): _d('Y29uY3JldGUgMA=='), _d('bWluZWNyYWZ0Om9yYW5nZV9jb25jcmV0ZQ=='): _d('Y29uY3JldGUgMQ=='), _d('bWluZWNyYWZ0Om1hZ2VudGFfY29uY3JldGU='): _d('Y29uY3JldGUgMg=='), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY29uY3JldGU='): _d('Y29uY3JldGUgMw=='), _d('bWluZWNyYWZ0OnllbGxvd19jb25jcmV0ZQ=='): _d('Y29uY3JldGUgNA=='), _d('bWluZWNyYWZ0OmxpbWVfY29uY3JldGU='): _d('Y29uY3JldGUgNQ=='), _d('bWluZWNyYWZ0OnBpbmtfY29uY3JldGU='): _d('Y29uY3JldGUgNg=='), _d('bWluZWNyYWZ0OmdyYXlfY29uY3JldGU='): _d('Y29uY3JldGUgNw=='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY29uY3JldGU='): _d('Y29uY3JldGUgOA=='), _d('bWluZWNyYWZ0OmN5YW5fY29uY3JldGU='): _d('Y29uY3JldGUgOQ=='), _d('bWluZWNyYWZ0OnB1cnBsZV9jb25jcmV0ZQ=='): _d('Y29uY3JldGUgMTA='), _d('bWluZWNyYWZ0OmJsdWVfY29uY3JldGU='): _d('Y29uY3JldGUgMTE='), _d('bWluZWNyYWZ0OmJyb3duX2NvbmNyZXRl'): _d('Y29uY3JldGUgMTI='), _d('bWluZWNyYWZ0OmdyZWVuX2NvbmNyZXRl'): _d('Y29uY3JldGUgMTM='), _d('bWluZWNyYWZ0OnJlZF9jb25jcmV0ZQ=='): _d('Y29uY3JldGUgMTQ='), _d('bWluZWNyYWZ0OmJsYWNrX2NvbmNyZXRl'): _d('Y29uY3JldGUgMTU='), _d('bWluZWNyYWZ0Om9ha19zdGFpcnM='): _d('b2FrX3N0YWlycw=='), _d('bWluZWNyYWZ0OnNwcnVjZV9zdGFpcnM='): _d('c3BydWNlX3N0YWlycw=='), _d('bWluZWNyYWZ0OmJpcmNoX3N0YWlycw=='): _d('YmlyY2hfc3RhaXJz'), _d('bWluZWNyYWZ0Omp1bmdsZV9zdGFpcnM='): _d('anVuZ2xlX3N0YWlycw=='), _d('bWluZWNyYWZ0OmFjYWNpYV9zdGFpcnM='): _d('YWNhY2lhX3N0YWlycw=='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3N0YWlycw=='): _d('ZGFya19vYWtfc3RhaXJz'), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3N0YWlycw=='): _d('bWFuZ3JvdmVfc3RhaXJz'), _d('bWluZWNyYWZ0OmNoZXJyeV9zdGFpcnM='): _d('Y2hlcnJ5X3N0YWlycw=='), _d('bWluZWNyYWZ0OmJhbWJvb19zdGFpcnM='): _d('YmFtYm9vX3N0YWlycw=='), _d('bWluZWNyYWZ0OmNyaW1zb25fc3RhaXJz'): _d('Y3JpbXNvbl9zdGFpcnM='), _d('bWluZWNyYWZ0OndhcnBlZF9zdGFpcnM='): _d('d2FycGVkX3N0YWlycw=='), _d('bWluZWNyYWZ0OnN0b25lX3N0YWlycw=='): _d('c3RvbmVfc3RhaXJz'), _d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3N0YWlycw=='): _d('Y29iYmxlc3RvbmVfc3RhaXJz'), _d('bWluZWNyYWZ0Om1vc3N5X2NvYmJsZXN0b25lX3N0YWlycw=='): _d('bW9zc3lfY29iYmxlc3RvbmVfc3RhaXJz'), _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3N0YWlycw=='): _d('c3RvbmVfYnJpY2tfc3RhaXJz'), _d('bWluZWNyYWZ0Om1vc3N5X3N0b25lX2JyaWNrX3N0YWlycw=='): _d('bW9zc3lfc3RvbmVfYnJpY2tfc3RhaXJz'), _d('bWluZWNyYWZ0OmFuZGVzaXRlX3N0YWlycw=='): _d('YW5kZXNpdGVfc3RhaXJz'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2FuZGVzaXRlX3N0YWlycw=='): _d('cG9saXNoZWRfYW5kZXNpdGVfc3RhaXJz'), _d('bWluZWNyYWZ0OmRpb3JpdGVfc3RhaXJz'): _d('ZGlvcml0ZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2Rpb3JpdGVfc3RhaXJz'): _d('cG9saXNoZWRfZGlvcml0ZV9zdGFpcnM='), _d('bWluZWNyYWZ0OmdyYW5pdGVfc3RhaXJz'): _d('Z3Jhbml0ZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2dyYW5pdGVfc3RhaXJz'): _d('cG9saXNoZWRfZ3Jhbml0ZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnNhbmRzdG9uZV9zdGFpcnM='): _d('c2FuZHN0b25lX3N0YWlycw=='), _d('bWluZWNyYWZ0OnNtb290aF9zYW5kc3RvbmVfc3RhaXJz'): _d('c21vb3RoX3NhbmRzdG9uZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmVfc3RhaXJz'): _d('cmVkX3NhbmRzdG9uZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnNtb290aF9yZWRfc2FuZHN0b25lX3N0YWlycw=='): _d('c21vb3RoX3JlZF9zYW5kc3RvbmVfc3RhaXJz'), _d('bWluZWNyYWZ0OmJyaWNrX3N0YWlycw=='): _d('YnJpY2tfc3RhaXJz'), _d('bWluZWNyYWZ0Om11ZF9icmlja19zdGFpcnM='): _d('bXVkX2JyaWNrX3N0YWlycw=='), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19zdGFpcnM='): _d('bmV0aGVyX2JyaWNrX3N0YWlycw=='), _d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2tfc3RhaXJz'): _d('cmVkX25ldGhlcl9icmlja19zdGFpcnM='), _d('bWluZWNyYWZ0OnF1YXJ0el9zdGFpcnM='): _d('cXVhcnR6X3N0YWlycw=='), _d('bWluZWNyYWZ0OnNtb290aF9xdWFydHpfc3RhaXJz'): _d('c21vb3RoX3F1YXJ0el9zdGFpcnM='), _d('bWluZWNyYWZ0OnB1cnB1cl9zdGFpcnM='): _d('cHVycHVyX3N0YWlycw=='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfc3RhaXJz'): _d('cHJpc21hcmluZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfYnJpY2tfc3RhaXJz'): _d('cHJpc21hcmluZV9icmlja19zdGFpcnM='), _d('bWluZWNyYWZ0OmRhcmtfcHJpc21hcmluZV9zdGFpcnM='): _d('ZGFya19wcmlzbWFyaW5lX3N0YWlycw=='), _d('bWluZWNyYWZ0OmJsYWNrc3RvbmVfc3RhaXJz'): _d('YmxhY2tzdG9uZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfc3RhaXJz'): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9zdGFpcnM='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnJpY2tfc3RhaXJz'): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9icmlja19zdGFpcnM='), _d('bWluZWNyYWZ0OmVuZF9zdG9uZV9icmlja19zdGFpcnM='): _d('ZW5kX3N0b25lX2JyaWNrX3N0YWlycw=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV90aWxlX3N0YWlycw=='): _d('ZGVlcHNsYXRlX3RpbGVfc3RhaXJz'), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9icmlja19zdGFpcnM='): _d('ZGVlcHNsYXRlX2JyaWNrX3N0YWlycw=='), _d('bWluZWNyYWZ0OmNvYmJsZWRfZGVlcHNsYXRlX3N0YWlycw=='): _d('Y29iYmxlZF9kZWVwc2xhdGVfc3RhaXJz'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2RlZXBzbGF0ZV9zdGFpcnM='): _d('cG9saXNoZWRfZGVlcHNsYXRlX3N0YWlycw=='), _d('bWluZWNyYWZ0OmN1dF9jb3BwZXJfc3RhaXJz'): _d('Y3V0X2NvcHBlcl9zdGFpcnM='), _d('bWluZWNyYWZ0OmV4cG9zZWRfY3V0X2NvcHBlcl9zdGFpcnM='): _d('ZXhwb3NlZF9jdXRfY29wcGVyX3N0YWlycw=='), _d('bWluZWNyYWZ0OndlYXRoZXJlZF9jdXRfY29wcGVyX3N0YWlycw=='): _d('d2VhdGhlcmVkX2N1dF9jb3BwZXJfc3RhaXJz'), _d('bWluZWNyYWZ0Om94aWRpemVkX2N1dF9jb3BwZXJfc3RhaXJz'): _d('b3hpZGl6ZWRfY3V0X2NvcHBlcl9zdGFpcnM='), _d('bWluZWNyYWZ0OndheGVkX2N1dF9jb3BwZXJfc3RhaXJz'): _d('d2F4ZWRfY3V0X2NvcHBlcl9zdGFpcnM='), _d('bWluZWNyYWZ0OndheGVkX2V4cG9zZWRfY3V0X2NvcHBlcl9zdGFpcnM='): _d('d2F4ZWRfZXhwb3NlZF9jdXRfY29wcGVyX3N0YWlycw=='), _d('bWluZWNyYWZ0OndheGVkX3dlYXRoZXJlZF9jdXRfY29wcGVyX3N0YWlycw=='): _d('d2F4ZWRfd2VhdGhlcmVkX2N1dF9jb3BwZXJfc3RhaXJz'), _d('bWluZWNyYWZ0OndheGVkX294aWRpemVkX2N1dF9jb3BwZXJfc3RhaXJz'): _d('d2F4ZWRfb3hpZGl6ZWRfY3V0X2NvcHBlcl9zdGFpcnM='), _d('bWluZWNyYWZ0Om9ha19zbGFi'): _d('b2FrX3NsYWI='), _d('bWluZWNyYWZ0OnNwcnVjZV9zbGFi'): _d('c3BydWNlX3NsYWI='), _d('bWluZWNyYWZ0OmJpcmNoX3NsYWI='): _d('YmlyY2hfc2xhYg=='), _d('bWluZWNyYWZ0Omp1bmdsZV9zbGFi'): _d('anVuZ2xlX3NsYWI='), _d('bWluZWNyYWZ0OmFjYWNpYV9zbGFi'): _d('YWNhY2lhX3NsYWI='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3NsYWI='): _d('ZGFya19vYWtfc2xhYg=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3NsYWI='): _d('bWFuZ3JvdmVfc2xhYg=='), _d('bWluZWNyYWZ0OmNoZXJyeV9zbGFi'): _d('Y2hlcnJ5X3NsYWI='), _d('bWluZWNyYWZ0OmJhbWJvb19zbGFi'): _d('YmFtYm9vX3NsYWI='), _d('bWluZWNyYWZ0OmNyaW1zb25fc2xhYg=='): _d('Y3JpbXNvbl9zbGFi'), _d('bWluZWNyYWZ0OndhcnBlZF9zbGFi'): _d('d2FycGVkX3NsYWI='), _d('bWluZWNyYWZ0OnN0b25lX3NsYWI='): _d('c3RvbmVfc2xhYg=='), _d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3NsYWI='): _d('Y29iYmxlc3RvbmVfc2xhYg=='), _d('bWluZWNyYWZ0Om1vc3N5X2NvYmJsZXN0b25lX3NsYWI='): _d('bW9zc3lfY29iYmxlc3RvbmVfc2xhYg=='), _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3NsYWI='): _d('c3RvbmVfYnJpY2tfc2xhYg=='), _d('bWluZWNyYWZ0Om1vc3N5X3N0b25lX2JyaWNrX3NsYWI='): _d('bW9zc3lfc3RvbmVfYnJpY2tfc2xhYg=='), _d('bWluZWNyYWZ0OmFuZGVzaXRlX3NsYWI='): _d('YW5kZXNpdGVfc2xhYg=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2FuZGVzaXRlX3NsYWI='): _d('cG9saXNoZWRfYW5kZXNpdGVfc2xhYg=='), _d('bWluZWNyYWZ0OmRpb3JpdGVfc2xhYg=='): _d('ZGlvcml0ZV9zbGFi'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2Rpb3JpdGVfc2xhYg=='): _d('cG9saXNoZWRfZGlvcml0ZV9zbGFi'), _d('bWluZWNyYWZ0OmdyYW5pdGVfc2xhYg=='): _d('Z3Jhbml0ZV9zbGFi'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2dyYW5pdGVfc2xhYg=='): _d('cG9saXNoZWRfZ3Jhbml0ZV9zbGFi'), _d('bWluZWNyYWZ0OnNhbmRzdG9uZV9zbGFi'): _d('c2FuZHN0b25lX3NsYWI='), _d('bWluZWNyYWZ0OmN1dF9zYW5kc3RvbmVfc2xhYg=='): _d('Y3V0X3NhbmRzdG9uZV9zbGFi'), _d('bWluZWNyYWZ0OnNtb290aF9zYW5kc3RvbmVfc2xhYg=='): _d('c21vb3RoX3NhbmRzdG9uZV9zbGFi'), _d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmVfc2xhYg=='): _d('cmVkX3NhbmRzdG9uZV9zbGFi'), _d('bWluZWNyYWZ0OmN1dF9yZWRfc2FuZHN0b25lX3NsYWI='): _d('Y3V0X3JlZF9zYW5kc3RvbmVfc2xhYg=='), _d('bWluZWNyYWZ0OnNtb290aF9yZWRfc2FuZHN0b25lX3NsYWI='): _d('c21vb3RoX3JlZF9zYW5kc3RvbmVfc2xhYg=='), _d('bWluZWNyYWZ0OmJyaWNrX3NsYWI='): _d('YnJpY2tfc2xhYg=='), _d('bWluZWNyYWZ0Om11ZF9icmlja19zbGFi'): _d('bXVkX2JyaWNrX3NsYWI='), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19zbGFi'): _d('bmV0aGVyX2JyaWNrX3NsYWI='), _d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2tfc2xhYg=='): _d('cmVkX25ldGhlcl9icmlja19zbGFi'), _d('bWluZWNyYWZ0OnF1YXJ0el9zbGFi'): _d('cXVhcnR6X3NsYWI='), _d('bWluZWNyYWZ0OnNtb290aF9xdWFydHpfc2xhYg=='): _d('c21vb3RoX3F1YXJ0el9zbGFi'), _d('bWluZWNyYWZ0OnB1cnB1cl9zbGFi'): _d('cHVycHVyX3NsYWI='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfc2xhYg=='): _d('cHJpc21hcmluZV9zbGFi'), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfYnJpY2tfc2xhYg=='): _d('cHJpc21hcmluZV9icmlja19zbGFi'), _d('bWluZWNyYWZ0OmRhcmtfcHJpc21hcmluZV9zbGFi'): _d('ZGFya19wcmlzbWFyaW5lX3NsYWI='), _d('bWluZWNyYWZ0OmJsYWNrc3RvbmVfc2xhYg=='): _d('YmxhY2tzdG9uZV9zbGFi'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfc2xhYg=='): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9zbGFi'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnJpY2tfc2xhYg=='): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9icmlja19zbGFi'), _d('bWluZWNyYWZ0OmVuZF9zdG9uZV9icmlja19zbGFi'): _d('ZW5kX3N0b25lX2JyaWNrX3NsYWI='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV90aWxlX3NsYWI='): _d('ZGVlcHNsYXRlX3RpbGVfc2xhYg=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9icmlja19zbGFi'): _d('ZGVlcHNsYXRlX2JyaWNrX3NsYWI='), _d('bWluZWNyYWZ0OmNvYmJsZWRfZGVlcHNsYXRlX3NsYWI='): _d('Y29iYmxlZF9kZWVwc2xhdGVfc2xhYg=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2RlZXBzbGF0ZV9zbGFi'): _d('cG9saXNoZWRfZGVlcHNsYXRlX3NsYWI='), _d('bWluZWNyYWZ0OmN1dF9jb3BwZXJfc2xhYg=='): _d('Y3V0X2NvcHBlcl9zbGFi'), _d('bWluZWNyYWZ0OmV4cG9zZWRfY3V0X2NvcHBlcl9zbGFi'): _d('ZXhwb3NlZF9jdXRfY29wcGVyX3NsYWI='), _d('bWluZWNyYWZ0OndlYXRoZXJlZF9jdXRfY29wcGVyX3NsYWI='): _d('d2VhdGhlcmVkX2N1dF9jb3BwZXJfc2xhYg=='), _d('bWluZWNyYWZ0Om94aWRpemVkX2N1dF9jb3BwZXJfc2xhYg=='): _d('b3hpZGl6ZWRfY3V0X2NvcHBlcl9zbGFi'), _d('bWluZWNyYWZ0OndheGVkX2N1dF9jb3BwZXJfc2xhYg=='): _d('d2F4ZWRfY3V0X2NvcHBlcl9zbGFi'), _d('bWluZWNyYWZ0OndheGVkX2V4cG9zZWRfY3V0X2NvcHBlcl9zbGFi'): _d('d2F4ZWRfZXhwb3NlZF9jdXRfY29wcGVyX3NsYWI='), _d('bWluZWNyYWZ0OndheGVkX3dlYXRoZXJlZF9jdXRfY29wcGVyX3NsYWI='): _d('d2F4ZWRfd2VhdGhlcmVkX2N1dF9jb3BwZXJfc2xhYg=='), _d('bWluZWNyYWZ0OndheGVkX294aWRpemVkX2N1dF9jb3BwZXJfc2xhYg=='): _d('d2F4ZWRfb3hpZGl6ZWRfY3V0X2NvcHBlcl9zbGFi'), _d('bWluZWNyYWZ0Om9ha19mZW5jZQ=='): _d('b2FrX2ZlbmNl'), _d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZQ=='): _d('c3BydWNlX2ZlbmNl'), _d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNl'): _d('YmlyY2hfZmVuY2U='), _d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZQ=='): _d('anVuZ2xlX2ZlbmNl'), _d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZQ=='): _d('YWNhY2lhX2ZlbmNl'), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNl'): _d('ZGFya19vYWtfZmVuY2U='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2ZlbmNl'): _d('bWFuZ3JvdmVfZmVuY2U='), _d('bWluZWNyYWZ0OmNoZXJyeV9mZW5jZQ=='): _d('Y2hlcnJ5X2ZlbmNl'), _d('bWluZWNyYWZ0OmJhbWJvb19mZW5jZQ=='): _d('YmFtYm9vX2ZlbmNl'), _d('bWluZWNyYWZ0OmNyaW1zb25fZmVuY2U='): _d('Y3JpbXNvbl9mZW5jZQ=='), _d('bWluZWNyYWZ0OndhcnBlZF9mZW5jZQ=='): _d('d2FycGVkX2ZlbmNl'), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19mZW5jZQ=='): _d('bmV0aGVyX2JyaWNrX2ZlbmNl'), _d('bWluZWNyYWZ0Om9ha19mZW5jZV9nYXRl'): _d('b2FrX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZV9nYXRl'): _d('c3BydWNlX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNlX2dhdGU='): _d('YmlyY2hfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZV9nYXRl'): _d('anVuZ2xlX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZV9nYXRl'): _d('YWNhY2lhX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNlX2dhdGU='): _d('ZGFya19vYWtfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2ZlbmNlX2dhdGU='): _d('bWFuZ3JvdmVfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0OmNoZXJyeV9mZW5jZV9nYXRl'): _d('Y2hlcnJ5X2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmJhbWJvb19mZW5jZV9nYXRl'): _d('YmFtYm9vX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmNyaW1zb25fZmVuY2VfZ2F0ZQ=='): _d('Y3JpbXNvbl9mZW5jZV9nYXRl'), _d('bWluZWNyYWZ0OndhcnBlZF9mZW5jZV9nYXRl'): _d('d2FycGVkX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmNvYmJsZXN0b25lX3dhbGw='): _d('Y29iYmxlc3RvbmVfd2FsbA=='), _d('bWluZWNyYWZ0Om1vc3N5X2NvYmJsZXN0b25lX3dhbGw='): _d('bW9zc3lfY29iYmxlc3RvbmVfd2FsbA=='), _d('bWluZWNyYWZ0OnN0b25lX2JyaWNrX3dhbGw='): _d('c3RvbmVfYnJpY2tfd2FsbA=='), _d('bWluZWNyYWZ0Om1vc3N5X3N0b25lX2JyaWNrX3dhbGw='): _d('bW9zc3lfc3RvbmVfYnJpY2tfd2FsbA=='), _d('bWluZWNyYWZ0OmFuZGVzaXRlX3dhbGw='): _d('YW5kZXNpdGVfd2FsbA=='), _d('bWluZWNyYWZ0OmRpb3JpdGVfd2FsbA=='): _d('ZGlvcml0ZV93YWxs'), _d('bWluZWNyYWZ0OmdyYW5pdGVfd2FsbA=='): _d('Z3Jhbml0ZV93YWxs'), _d('bWluZWNyYWZ0OnNhbmRzdG9uZV93YWxs'): _d('c2FuZHN0b25lX3dhbGw='), _d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmVfd2FsbA=='): _d('cmVkX3NhbmRzdG9uZV93YWxs'), _d('bWluZWNyYWZ0OmJyaWNrX3dhbGw='): _d('YnJpY2tfd2FsbA=='), _d('bWluZWNyYWZ0Om11ZF9icmlja193YWxs'): _d('bXVkX2JyaWNrX3dhbGw='), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja193YWxs'): _d('bmV0aGVyX2JyaWNrX3dhbGw='), _d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2tfd2FsbA=='): _d('cmVkX25ldGhlcl9icmlja193YWxs'), _d('bWluZWNyYWZ0OmVuZF9zdG9uZV9icmlja193YWxs'): _d('ZW5kX3N0b25lX2JyaWNrX3dhbGw='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfd2FsbA=='): _d('cHJpc21hcmluZV93YWxs'), _d('bWluZWNyYWZ0OmJsYWNrc3RvbmVfd2FsbA=='): _d('YmxhY2tzdG9uZV93YWxs'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfd2FsbA=='): _d('cG9saXNoZWRfYmxhY2tzdG9uZV93YWxs'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnJpY2tfd2FsbA=='): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9icmlja193YWxs'), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV90aWxlX3dhbGw='): _d('ZGVlcHNsYXRlX3RpbGVfd2FsbA=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9icmlja193YWxs'): _d('ZGVlcHNsYXRlX2JyaWNrX3dhbGw='), _d('bWluZWNyYWZ0OmNvYmJsZWRfZGVlcHNsYXRlX3dhbGw='): _d('Y29iYmxlZF9kZWVwc2xhdGVfd2FsbA=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2RlZXBzbGF0ZV93YWxs'): _d('cG9saXNoZWRfZGVlcHNsYXRlX3dhbGw='), _d('bWluZWNyYWZ0Om9ha19kb29y'): _d('b2FrX2Rvb3I='), _d('bWluZWNyYWZ0OnNwcnVjZV9kb29y'): _d('c3BydWNlX2Rvb3I='), _d('bWluZWNyYWZ0OmJpcmNoX2Rvb3I='): _d('YmlyY2hfZG9vcg=='), _d('bWluZWNyYWZ0Omp1bmdsZV9kb29y'): _d('anVuZ2xlX2Rvb3I='), _d('bWluZWNyYWZ0OmFjYWNpYV9kb29y'): _d('YWNhY2lhX2Rvb3I='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2Rvb3I='): _d('ZGFya19vYWtfZG9vcg=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2Rvb3I='): _d('bWFuZ3JvdmVfZG9vcg=='), _d('bWluZWNyYWZ0OmNoZXJyeV9kb29y'): _d('Y2hlcnJ5X2Rvb3I='), _d('bWluZWNyYWZ0OmJhbWJvb19kb29y'): _d('YmFtYm9vX2Rvb3I='), _d('bWluZWNyYWZ0OmNyaW1zb25fZG9vcg=='): _d('Y3JpbXNvbl9kb29y'), _d('bWluZWNyYWZ0OndhcnBlZF9kb29y'): _d('d2FycGVkX2Rvb3I='), _d('bWluZWNyYWZ0Omlyb25fZG9vcg=='): _d('aXJvbl9kb29y'), _d('bWluZWNyYWZ0Om9ha190cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OnNwcnVjZV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmJpcmNoX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Omp1bmdsZV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmFjYWNpYV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmNoZXJyeV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmJhbWJvb190cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmNyaW1zb25fdHJhcGRvb3I='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OndhcnBlZF90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Omlyb25fdHJhcGRvb3I='): _d('aXJvbl90cmFwZG9vcg=='), _d('bWluZWNyYWZ0Om9ha19idXR0b24='): _d('b2FrX2J1dHRvbg=='), _d('bWluZWNyYWZ0OnNwcnVjZV9idXR0b24='): _d('c3BydWNlX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmJpcmNoX2J1dHRvbg=='): _d('YmlyY2hfYnV0dG9u'), _d('bWluZWNyYWZ0Omp1bmdsZV9idXR0b24='): _d('anVuZ2xlX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmFjYWNpYV9idXR0b24='): _d('YWNhY2lhX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2J1dHRvbg=='): _d('ZGFya19vYWtfYnV0dG9u'), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2J1dHRvbg=='): _d('bWFuZ3JvdmVfYnV0dG9u'), _d('bWluZWNyYWZ0OmNoZXJyeV9idXR0b24='): _d('Y2hlcnJ5X2J1dHRvbg=='), _d('bWluZWNyYWZ0OmJhbWJvb19idXR0b24='): _d('YmFtYm9vX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmNyaW1zb25fYnV0dG9u'): _d('Y3JpbXNvbl9idXR0b24='), _d('bWluZWNyYWZ0OndhcnBlZF9idXR0b24='): _d('d2FycGVkX2J1dHRvbg=='), _d('bWluZWNyYWZ0OnN0b25lX2J1dHRvbg=='): _d('c3RvbmVfYnV0dG9u'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnV0dG9u'): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9idXR0b24='), _d('bWluZWNyYWZ0Om9ha19wcmVzc3VyZV9wbGF0ZQ=='): _d('b2FrX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OnNwcnVjZV9wcmVzc3VyZV9wbGF0ZQ=='): _d('c3BydWNlX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OmJpcmNoX3ByZXNzdXJlX3BsYXRl'): _d('YmlyY2hfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0Omp1bmdsZV9wcmVzc3VyZV9wbGF0ZQ=='): _d('anVuZ2xlX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OmFjYWNpYV9wcmVzc3VyZV9wbGF0ZQ=='): _d('YWNhY2lhX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3ByZXNzdXJlX3BsYXRl'): _d('ZGFya19vYWtfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3ByZXNzdXJlX3BsYXRl'): _d('bWFuZ3JvdmVfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OmNoZXJyeV9wcmVzc3VyZV9wbGF0ZQ=='): _d('Y2hlcnJ5X3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OmJhbWJvb19wcmVzc3VyZV9wbGF0ZQ=='): _d('YmFtYm9vX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OmNyaW1zb25fcHJlc3N1cmVfcGxhdGU='): _d('Y3JpbXNvbl9wcmVzc3VyZV9wbGF0ZQ=='), _d('bWluZWNyYWZ0OndhcnBlZF9wcmVzc3VyZV9wbGF0ZQ=='): _d('d2FycGVkX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OnN0b25lX3ByZXNzdXJlX3BsYXRl'): _d('c3RvbmVfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfcHJlc3N1cmVfcGxhdGU='): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9wcmVzc3VyZV9wbGF0ZQ=='), _d('bWluZWNyYWZ0OmxpZ2h0X3dlaWdodGVkX3ByZXNzdXJlX3BsYXRl'): _d('bGlnaHRfd2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OmhlYXZ5X3dlaWdodGVkX3ByZXNzdXJlX3BsYXRl'): _d('aGVhdnlfd2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OnJlZHN0b25lX3RvcmNo'): _d('cmVkc3RvbmVfdG9yY2g='), _d('bWluZWNyYWZ0OnJlZHN0b25lX3dhbGxfdG9yY2g='): _d('cmVkc3RvbmVfdG9yY2g='), _d('bWluZWNyYWZ0OnJlZHN0b25lX2xhbXA='): _d('cmVkc3RvbmVfbGFtcA=='), _d('bWluZWNyYWZ0OnBpc3Rvbg=='): _d('cGlzdG9u'), _d('bWluZWNyYWZ0OnN0aWNreV9waXN0b24='): _d('c3RpY2t5X3Bpc3Rvbg=='), _d('bWluZWNyYWZ0OmRpc3BlbnNlcg=='): _d('ZGlzcGVuc2Vy'), _d('bWluZWNyYWZ0OmRyb3BwZXI='): _d('ZHJvcHBlcg=='), _d('bWluZWNyYWZ0Om9ic2VydmVy'): _d('b2JzZXJ2ZXI='), _d('bWluZWNyYWZ0OmhvcHBlcg=='): _d('aG9wcGVy'), _d('bWluZWNyYWZ0OnJlcGVhdGVy'): _d('cmVwZWF0ZXI='), _d('bWluZWNyYWZ0OmNvbXBhcmF0b3I='): _d('Y29tcGFyYXRvcg=='), _d('bWluZWNyYWZ0Om5vdGVfYmxvY2s='): _d('bm90ZWJsb2Nr'), _d('bWluZWNyYWZ0OnRudA=='): _d('dG50'), _d('bWluZWNyYWZ0OmxldmVy'): _d('bGV2ZXI='), _d('bWluZWNyYWZ0OmRheWxpZ2h0X2RldGVjdG9y'): _d('ZGF5bGlnaHRfZGV0ZWN0b3I='), _d('bWluZWNyYWZ0OnRyaXB3aXJlX2hvb2s='): _d('dHJpcHdpcmVfaG9vaw=='), _d('bWluZWNyYWZ0OnRhcmdldA=='): _d('dGFyZ2V0'), _d('bWluZWNyYWZ0OnNjdWxrX3NlbnNvcg=='): _d('c2N1bGtfc2Vuc29y'), _d('bWluZWNyYWZ0OmNhbGlicmF0ZWRfc2N1bGtfc2Vuc29y'): _d('Y2FsaWJyYXRlZF9zY3Vsa19zZW5zb3I='), _d('bWluZWNyYWZ0OnRvcmNo'): _d('dG9yY2g='), _d('bWluZWNyYWZ0OndhbGxfdG9yY2g='): _d('dG9yY2g='), _d('bWluZWNyYWZ0OnNvdWxfdG9yY2g='): _d('c291bF90b3JjaA=='), _d('bWluZWNyYWZ0OnNvdWxfd2FsbF90b3JjaA=='): _d('c291bF90b3JjaA=='), _d('bWluZWNyYWZ0OmxhbnRlcm4='): _d('bGFudGVybg=='), _d('bWluZWNyYWZ0OnNvdWxfbGFudGVybg=='): _d('c291bF9sYW50ZXJu'), _d('bWluZWNyYWZ0OnNlYV9sYW50ZXJu'): _d('c2VhX2xhbnRlcm4='), _d('bWluZWNyYWZ0OmphY2tfb19sYW50ZXJu'): _d('amFja19vX2xhbnRlcm4='), _d('bWluZWNyYWZ0OmNhbXBmaXJl'): _d('Y2FtcGZpcmU='), _d('bWluZWNyYWZ0OnNvdWxfY2FtcGZpcmU='): _d('c291bF9jYW1wZmlyZQ=='), _d('bWluZWNyYWZ0OmNhbmRsZQ=='): _d('Y2FuZGxl'), _d('bWluZWNyYWZ0OndoaXRlX2NhbmRsZQ=='): _d('d2hpdGVfY2FuZGxl'), _d('bWluZWNyYWZ0OmVuZF9yb2Q='): _d('ZW5kX3JvZA=='), _d('bWluZWNyYWZ0OmZyb2dsaWdodA=='): _d('dmVyZGFudF9mcm9nbGlnaHQ='), _d('bWluZWNyYWZ0OnBlYXJsZXNjZW50X2Zyb2dsaWdodA=='): _d('cGVhcmxlc2NlbnRfZnJvZ2xpZ2h0'), _d('bWluZWNyYWZ0OnZlcmRhbnRfZnJvZ2xpZ2h0'): _d('dmVyZGFudF9mcm9nbGlnaHQ='), _d('bWluZWNyYWZ0Om9jaHJlX2Zyb2dsaWdodA=='): _d('b2NocmVfZnJvZ2xpZ2h0'), _d('bWluZWNyYWZ0OmdyYXNz'): _d('Z3Jhc3M='), _d('bWluZWNyYWZ0OnRhbGxfZ3Jhc3M='): _d('dGFsbGdyYXNz'), _d('bWluZWNyYWZ0OmZlcm4='): _d('ZmVybg=='), _d('bWluZWNyYWZ0OmxhcmdlX2Zlcm4='): _d('bGFyZ2VfZmVybg=='), _d('bWluZWNyYWZ0OmRlYWRfYnVzaA=='): _d('ZGVhZGJ1c2g='), _d('bWluZWNyYWZ0OmRhbmRlbGlvbg=='): _d('ZGFuZGVsaW9u'), _d('bWluZWNyYWZ0OnBvcHB5'): _d('cG9wcHk='), _d('bWluZWNyYWZ0OmJsdWVfb3JjaGlk'): _d('Ymx1ZV9vcmNoaWQ='), _d('bWluZWNyYWZ0OmFsbGl1bQ=='): _d('YWxsaXVt'), _d('bWluZWNyYWZ0OmF6dXJlX2JsdWV0'): _d('YXp1cmVfYmx1ZXQ='), _d('bWluZWNyYWZ0OnJlZF90dWxpcA=='): _d('cmVkX3R1bGlw'), _d('bWluZWNyYWZ0Om9yYW5nZV90dWxpcA=='): _d('b3JhbmdlX3R1bGlw'), _d('bWluZWNyYWZ0OndoaXRlX3R1bGlw'): _d('d2hpdGVfdHVsaXA='), _d('bWluZWNyYWZ0OnBpbmtfdHVsaXA='): _d('cGlua190dWxpcA=='), _d('bWluZWNyYWZ0Om94ZXllX2RhaXN5'): _d('b3hleWVfZGFpc3k='), _d('bWluZWNyYWZ0OmNvcm5mbG93ZXI='): _d('Y29ybmZsb3dlcg=='), _d('bWluZWNyYWZ0OmxpbHlfb2ZfdGhlX3ZhbGxleQ=='): _d('bGlseV9vZl90aGVfdmFsbGV5'), _d('bWluZWNyYWZ0OndpdGhlcl9yb3Nl'): _d('d2l0aGVyX3Jvc2U='), _d('bWluZWNyYWZ0OnN1bmZsb3dlcg=='): _d('c3VuZmxvd2Vy'), _d('bWluZWNyYWZ0OmxpbGFj'): _d('bGlsYWM='), _d('bWluZWNyYWZ0OnJvc2VfYnVzaA=='): _d('cm9zZV9idXNo'), _d('bWluZWNyYWZ0OnBlb255'): _d('cGVvbnk='), _d('bWluZWNyYWZ0OmxpbHlfcGFk'): _d('d2F0ZXJsaWx5'), _d('bWluZWNyYWZ0OnZpbmU='): _d('dmluZQ=='), _d('bWluZWNyYWZ0OndlZXBpbmdfdmluZXM='): _d('d2VlcGluZ192aW5lcw=='), _d('bWluZWNyYWZ0OnR3aXN0aW5nX3ZpbmVz'): _d('dHdpc3RpbmdfdmluZXM='), _d('bWluZWNyYWZ0OmNhY3R1cw=='): _d('Y2FjdHVz'), _d('bWluZWNyYWZ0OnN1Z2FyX2NhbmU='): _d('cmVlZHM='), _d('bWluZWNyYWZ0OmJhbWJvbw=='): _d('YmFtYm9v'), _d('bWluZWNyYWZ0OmJhbWJvb19zYXBsaW5n'): _d('YmFtYm9vX3NhcGxpbmc='), _d('bWluZWNyYWZ0OmJyb3duX211c2hyb29t'): _d('YnJvd25fbXVzaHJvb20='), _d('bWluZWNyYWZ0OnJlZF9tdXNocm9vbQ=='): _d('cmVkX211c2hyb29t'), _d('bWluZWNyYWZ0OmJyb3duX211c2hyb29tX2Jsb2Nr'): _d('YnJvd25fbXVzaHJvb21fYmxvY2s='), _d('bWluZWNyYWZ0OnJlZF9tdXNocm9vbV9ibG9jaw=='): _d('cmVkX211c2hyb29tX2Jsb2Nr'), _d('bWluZWNyYWZ0Om11c2hyb29tX3N0ZW0='): _d('bXVzaHJvb21fc3RlbQ=='), _d('bWluZWNyYWZ0OmNyaW1zb25fZnVuZ3Vz'): _d('Y3JpbXNvbl9mdW5ndXM='), _d('bWluZWNyYWZ0OndhcnBlZF9mdW5ndXM='): _d('d2FycGVkX2Z1bmd1cw=='), _d('bWluZWNyYWZ0OmNyaW1zb25fcm9vdHM='): _d('Y3JpbXNvbl9yb290cw=='), _d('bWluZWNyYWZ0OndhcnBlZF9yb290cw=='): _d('d2FycGVkX3Jvb3Rz'), _d('bWluZWNyYWZ0Om5ldGhlcl9zcHJvdXRz'): _d('bmV0aGVyX3Nwcm91dHM='), _d('bWluZWNyYWZ0Om5ldGhlcl93YXJ0'): _d('bmV0aGVyX3dhcnQ='), _d('bWluZWNyYWZ0Om5ldGhlcl93YXJ0X2Jsb2Nr'): _d('bmV0aGVyX3dhcnRfYmxvY2s='), _d('bWluZWNyYWZ0OndhcnBlZF93YXJ0X2Jsb2Nr'): _d('d2FycGVkX3dhcnRfYmxvY2s='), _d('bWluZWNyYWZ0OmF6YWxlYQ=='): _d('YXphbGVh'), _d('bWluZWNyYWZ0OmZsb3dlcmluZ19hemFsZWE='): _d('Zmxvd2VyaW5nX2F6YWxlYQ=='), _d('bWluZWNyYWZ0OmF6YWxlYV9sZWF2ZXM='): _d('YXphbGVhX2xlYXZlcw=='), _d('bWluZWNyYWZ0OmZsb3dlcmluZ19hemFsZWFfbGVhdmVz'): _d('Zmxvd2VyaW5nX2F6YWxlYV9sZWF2ZXM='), _d('bWluZWNyYWZ0Om1vc3NfY2FycGV0'): _d('bW9zc19jYXJwZXQ='), _d('bWluZWNyYWZ0OmJpZ19kcmlwbGVhZg=='): _d('YmlnX2RyaXBsZWFm'), _d('bWluZWNyYWZ0OnNtYWxsX2RyaXBsZWFm'): _d('c21hbGxfZHJpcGxlYWY='), _d('bWluZWNyYWZ0OnNwb3JlX2Jsb3Nzb20='): _d('c3BvcmVfYmxvc3NvbQ=='), _d('bWluZWNyYWZ0Omhhbmdpbmdfcm9vdHM='): _d('aGFuZ2luZ19yb290cw=='), _d('bWluZWNyYWZ0Omdsb3dfbGljaGVu'): _d('Z2xvd19saWNoZW4='), _d('bWluZWNyYWZ0OnBpbmtfcGV0YWxz'): _d('cGlua19wZXRhbHM='), _d('bWluZWNyYWZ0Om9ha19zYXBsaW5n'): _d('b2FrX3NhcGxpbmc='), _d('bWluZWNyYWZ0OnNwcnVjZV9zYXBsaW5n'): _d('c3BydWNlX3NhcGxpbmc='), _d('bWluZWNyYWZ0OmJpcmNoX3NhcGxpbmc='): _d('YmlyY2hfc2FwbGluZw=='), _d('bWluZWNyYWZ0Omp1bmdsZV9zYXBsaW5n'): _d('anVuZ2xlX3NhcGxpbmc='), _d('bWluZWNyYWZ0OmFjYWNpYV9zYXBsaW5n'): _d('YWNhY2lhX3NhcGxpbmc='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3NhcGxpbmc='): _d('ZGFya19vYWtfc2FwbGluZw=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3Byb3BhZ3VsZQ=='): _d('bWFuZ3JvdmVfcHJvcGFndWxl'), _d('bWluZWNyYWZ0OmNoZXJyeV9zYXBsaW5n'): _d('Y2hlcnJ5X3NhcGxpbmc='), _d('bWluZWNyYWZ0OnNhbmRzdG9uZQ=='): _d('c2FuZHN0b25l'), _d('bWluZWNyYWZ0OmNoaXNlbGVkX3NhbmRzdG9uZQ=='): _d('Y2hpc2VsZWRfc2FuZHN0b25l'), _d('bWluZWNyYWZ0OmN1dF9zYW5kc3RvbmU='): _d('Y3V0X3NhbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OnNtb290aF9zYW5kc3RvbmU='): _d('c21vb3RoX3NhbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OnJlZF9zYW5kc3RvbmU='): _d('cmVkX3NhbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OmNoaXNlbGVkX3JlZF9zYW5kc3RvbmU='): _d('Y2hpc2VsZWRfcmVkX3NhbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OmN1dF9yZWRfc2FuZHN0b25l'): _d('Y3V0X3JlZF9zYW5kc3RvbmU='), _d('bWluZWNyYWZ0OnNtb290aF9yZWRfc2FuZHN0b25l'): _d('c21vb3RoX3JlZF9zYW5kc3RvbmU='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmU='): _d('cHJpc21hcmluZQ=='), _d('bWluZWNyYWZ0OnByaXNtYXJpbmVfYnJpY2tz'): _d('cHJpc21hcmluZV9icmlja3M='), _d('bWluZWNyYWZ0OmRhcmtfcHJpc21hcmluZQ=='): _d('ZGFya19wcmlzbWFyaW5l'), _d('bWluZWNyYWZ0OmNvcmFsX2Jsb2Nr'): _d('Y29yYWxfYmxvY2s='), _d('bWluZWNyYWZ0OnR1YmVfY29yYWxfYmxvY2s='): _d('dHViZV9jb3JhbF9ibG9jaw=='), _d('bWluZWNyYWZ0OmJyYWluX2NvcmFsX2Jsb2Nr'): _d('YnJhaW5fY29yYWxfYmxvY2s='), _d('bWluZWNyYWZ0OmJ1YmJsZV9jb3JhbF9ibG9jaw=='): _d('YnViYmxlX2NvcmFsX2Jsb2Nr'), _d('bWluZWNyYWZ0OmZpcmVfY29yYWxfYmxvY2s='): _d('ZmlyZV9jb3JhbF9ibG9jaw=='), _d('bWluZWNyYWZ0Omhvcm5fY29yYWxfYmxvY2s='): _d('aG9ybl9jb3JhbF9ibG9jaw=='), _d('bWluZWNyYWZ0OnR1YmVfY29yYWw='): _d('dHViZV9jb3JhbA=='), _d('bWluZWNyYWZ0OmJyYWluX2NvcmFs'): _d('YnJhaW5fY29yYWw='), _d('bWluZWNyYWZ0OmJ1YmJsZV9jb3JhbA=='): _d('YnViYmxlX2NvcmFs'), _d('bWluZWNyYWZ0OmZpcmVfY29yYWw='): _d('ZmlyZV9jb3JhbA=='), _d('bWluZWNyYWZ0Omhvcm5fY29yYWw='): _d('aG9ybl9jb3JhbA=='), _d('bWluZWNyYWZ0OnR1YmVfY29yYWxfZmFu'): _d('dHViZV9jb3JhbF9mYW4='), _d('bWluZWNyYWZ0OmJyYWluX2NvcmFsX2Zhbg=='): _d('YnJhaW5fY29yYWxfZmFu'), _d('bWluZWNyYWZ0OmJ1YmJsZV9jb3JhbF9mYW4='): _d('YnViYmxlX2NvcmFsX2Zhbg=='), _d('bWluZWNyYWZ0OmZpcmVfY29yYWxfZmFu'): _d('ZmlyZV9jb3JhbF9mYW4='), _d('bWluZWNyYWZ0Omhvcm5fY29yYWxfZmFu'): _d('aG9ybl9jb3JhbF9mYW4='), _d('bWluZWNyYWZ0OmRlYWRfdHViZV9jb3JhbF9ibG9jaw=='): _d('ZGVhZF90dWJlX2NvcmFsX2Jsb2Nr'), _d('bWluZWNyYWZ0OmRlYWRfYnJhaW5fY29yYWxfYmxvY2s='): _d('ZGVhZF9icmFpbl9jb3JhbF9ibG9jaw=='), _d('bWluZWNyYWZ0OmRlYWRfYnViYmxlX2NvcmFsX2Jsb2Nr'): _d('ZGVhZF9idWJibGVfY29yYWxfYmxvY2s='), _d('bWluZWNyYWZ0OmRlYWRfZmlyZV9jb3JhbF9ibG9jaw=='): _d('ZGVhZF9maXJlX2NvcmFsX2Jsb2Nr'), _d('bWluZWNyYWZ0OmRlYWRfaG9ybl9jb3JhbF9ibG9jaw=='): _d('ZGVhZF9ob3JuX2NvcmFsX2Jsb2Nr'), _d('bWluZWNyYWZ0OmRyaWVkX2tlbHBfYmxvY2s='): _d('ZHJpZWRfa2VscF9ibG9jaw=='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV90aWxlcw=='): _d('ZGVlcHNsYXRlX3RpbGVz'), _d('bWluZWNyYWZ0OmNyYWNrZWRfZGVlcHNsYXRlX3RpbGVz'): _d('Y3JhY2tlZF9kZWVwc2xhdGVfdGlsZXM='), _d('bWluZWNyYWZ0OmRlZXBzbGF0ZV9icmlja3M='): _d('ZGVlcHNsYXRlX2JyaWNrcw=='), _d('bWluZWNyYWZ0OmNyYWNrZWRfZGVlcHNsYXRlX2JyaWNrcw=='): _d('Y3JhY2tlZF9kZWVwc2xhdGVfYnJpY2tz'), _d('bWluZWNyYWZ0OmNoaXNlbGVkX2RlZXBzbGF0ZQ=='): _d('Y2hpc2VsZWRfZGVlcHNsYXRl'), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2RlZXBzbGF0ZQ=='): _d('cG9saXNoZWRfZGVlcHNsYXRl'), _d('bWluZWNyYWZ0OnJlaW5mb3JjZWRfZGVlcHNsYXRl'): _d('cmVpbmZvcmNlZF9kZWVwc2xhdGU='), _d('bWluZWNyYWZ0OmluZmVzdGVkX2RlZXBzbGF0ZQ=='): _d('aW5mZXN0ZWRfZGVlcHNsYXRl'), _d('bWluZWNyYWZ0OmFtZXRoeXN0X2Jsb2Nr'): _d('YW1ldGh5c3RfYmxvY2s='), _d('bWluZWNyYWZ0OmJ1ZGRpbmdfYW1ldGh5c3Q='): _d('YnVkZGluZ19hbWV0aHlzdA=='), _d('bWluZWNyYWZ0OmFtZXRoeXN0X2NsdXN0ZXI='): _d('YW1ldGh5c3RfY2x1c3Rlcg=='), _d('bWluZWNyYWZ0OmxhcmdlX2FtZXRoeXN0X2J1ZA=='): _d('bGFyZ2VfYW1ldGh5c3RfYnVk'), _d('bWluZWNyYWZ0Om1lZGl1bV9hbWV0aHlzdF9idWQ='): _d('bWVkaXVtX2FtZXRoeXN0X2J1ZA=='), _d('bWluZWNyYWZ0OnNtYWxsX2FtZXRoeXN0X2J1ZA=='): _d('c21hbGxfYW1ldGh5c3RfYnVk'), _d('bWluZWNyYWZ0OnRpbnRlZF9nbGFzcw=='): _d('dGludGVkX2dsYXNz'), _d('bWluZWNyYWZ0OnNtb290aF9iYXNhbHQ='): _d('c21vb3RoX2Jhc2FsdA=='), _d('bWluZWNyYWZ0Om11ZA=='): _d('bXVk'), _d('bWluZWNyYWZ0Om11ZF9icmlja3M='): _d('bXVkX2JyaWNrcw=='), _d('bWluZWNyYWZ0OnBhY2tlZF9tdWQ='): _d('cGFja2VkX211ZA=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3Jvb3Rz'): _d('bWFuZ3JvdmVfcm9vdHM='), _d('bWluZWNyYWZ0Om11ZGR5X21hbmdyb3ZlX3Jvb3Rz'): _d('bXVkZHlfbWFuZ3JvdmVfcm9vdHM='), _d('bWluZWNyYWZ0OmJhbWJvb19ibG9jaw=='): _d('YmFtYm9vX2Jsb2Nr'), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2JhbWJvb19ibG9jaw=='): _d('c3RyaXBwZWRfYmFtYm9vX2Jsb2Nr'), _d('bWluZWNyYWZ0OmJhbWJvb19wbGFua3M='): _d('YmFtYm9vX3BsYW5rcw=='), _d('bWluZWNyYWZ0OmJhbWJvb19tb3NhaWM='): _d('YmFtYm9vX21vc2FpYw=='), _d('bWluZWNyYWZ0OmJhbWJvb19tb3NhaWNfc3RhaXJz'): _d('YmFtYm9vX21vc2FpY19zdGFpcnM='), _d('bWluZWNyYWZ0OmJhbWJvb19tb3NhaWNfc2xhYg=='): _d('YmFtYm9vX21vc2FpY19zbGFi'), _d('bWluZWNyYWZ0OmJhbWJvb193YWxsX3NpZ24='): _d('YmFtYm9vX3dhbGxfc2lnbg=='), _d('bWluZWNyYWZ0OmJvb2tzaGVsZg=='): _d('Ym9va3NoZWxm'), _d('bWluZWNyYWZ0OmJyaWNrX2Jsb2Nr'): _d('YnJpY2tfYmxvY2s='), _d('bWluZWNyYWZ0OmNyYWZ0aW5nX3RhYmxl'): _d('Y3JhZnRpbmdfdGFibGU='), _d('bWluZWNyYWZ0OmZ1cm5hY2U='): _d('ZnVybmFjZQ=='), _d('bWluZWNyYWZ0OmJsYXN0X2Z1cm5hY2U='): _d('Ymxhc3RfZnVybmFjZQ=='), _d('bWluZWNyYWZ0OnNtb2tlcg=='): _d('c21va2Vy'), _d('bWluZWNyYWZ0OmJhcnJlbA=='): _d('YmFycmVs'), _d('bWluZWNyYWZ0OmNoZXN0'): _d('Y2hlc3Q='), _d('bWluZWNyYWZ0OnRyYXBwZWRfY2hlc3Q='): _d('dHJhcHBlZF9jaGVzdA=='), _d('bWluZWNyYWZ0OmVuZGVyX2NoZXN0'): _d('ZW5kZXJfY2hlc3Q='), _d('bWluZWNyYWZ0OnNodWxrZXJfYm94'): _d('c2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0OndoaXRlX3NodWxrZXJfYm94'): _d('d2hpdGVfc2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0OmVuY2hhbnRpbmdfdGFibGU='): _d('ZW5jaGFudGluZ190YWJsZQ=='), _d('bWluZWNyYWZ0OmFudmls'): _d('YW52aWw='), _d('bWluZWNyYWZ0OmNoaXBwZWRfYW52aWw='): _d('Y2hpcHBlZF9hbnZpbA=='), _d('bWluZWNyYWZ0OmRhbWFnZWRfYW52aWw='): _d('ZGFtYWdlZF9hbnZpbA=='), _d('bWluZWNyYWZ0Omp1a2Vib3g='): _d('anVrZWJveA=='), _d('bWluZWNyYWZ0OmxvZGVzdG9uZQ=='): _d('bG9kZXN0b25l'), _d('bWluZWNyYWZ0OnJlc3Bhd25fYW5jaG9y'): _d('cmVzcGF3bl9hbmNob3I='), _d('bWluZWNyYWZ0OmJlYWNvbg=='): _d('YmVhY29u'), _d('bWluZWNyYWZ0OmNvbmR1aXQ='): _d('Y29uZHVpdA=='), _d('bWluZWNyYWZ0OnNjYWZmb2xkaW5n'): _d('c2NhZmZvbGRpbmc='), _d('bWluZWNyYWZ0OmxhZGRlcg=='): _d('bGFkZGVy'), _d('bWluZWNyYWZ0OnBvaW50ZWRfZHJpcHN0b25l'): _d('cG9pbnRlZF9kcmlwc3RvbmU='), _d('bWluZWNyYWZ0OmNoYWlu'): _d('Y2hhaW4='), _d('bWluZWNyYWZ0Omlyb25fYmFycw=='): _d('aXJvbl9iYXJz'), _d('bWluZWNyYWZ0OmxpZ2h0bmluZ19yb2Q='): _d('bGlnaHRuaW5nX3JvZA=='), _d('bWluZWNyYWZ0OmJlbGw='): _d('YmVsbA=='), _d('bWluZWNyYWZ0OmdyaW5kc3RvbmU='): _d('Z3JpbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OnN0b25lY3V0dGVy'): _d('c3RvbmVjdXR0ZXI='), _d('bWluZWNyYWZ0Omxvb20='): _d('bG9vbQ=='), _d('bWluZWNyYWZ0OmNhcnRvZ3JhcGh5X3RhYmxl'): _d('Y2FydG9ncmFwaHlfdGFibGU='), _d('bWluZWNyYWZ0OmZsZXRjaGluZ190YWJsZQ=='): _d('ZmxldGNoaW5nX3RhYmxl'), _d('bWluZWNyYWZ0OnNtaXRoaW5nX3RhYmxl'): _d('c21pdGhpbmdfdGFibGU='), _d('bWluZWNyYWZ0OmNhdWxkcm9u'): _d('Y2F1bGRyb24='), _d('bWluZWNyYWZ0OmNvbXBvc3Rlcg=='): _d('Y29tcG9zdGVy'), _d('bWluZWNyYWZ0OmJlZWhpdmU='): _d('YmVlaGl2ZQ=='), _d('bWluZWNyYWZ0OmJlZV9uZXN0'): _d('YmVlX25lc3Q='), _d('bWluZWNyYWZ0OmhheV9ibG9jaw=='): _d('aGF5X2Jsb2Nr'), _d('bWluZWNyYWZ0Om1lbG9u'): _d('bWVsb25fYmxvY2s='), _d('bWluZWNyYWZ0OnB1bXBraW4='): _d('cHVtcGtpbg=='), _d('bWluZWNyYWZ0OmNhcnZlZF9wdW1wa2lu'): _d('Y2FydmVkX3B1bXBraW4='), _d('bWluZWNyYWZ0OnJhd19pcm9uX2Jsb2Nr'): _d('cmF3X2lyb25fYmxvY2s='), _d('bWluZWNyYWZ0OnJhd19jb3BwZXJfYmxvY2s='): _d('cmF3X2NvcHBlcl9ibG9jaw=='), _d('bWluZWNyYWZ0OnJhd19nb2xkX2Jsb2Nr'): _d('cmF3X2dvbGRfYmxvY2s='), _d('bWluZWNyYWZ0Om5ldGhlcml0ZV9ibG9jaw=='): _d('bmV0aGVyaXRlX2Jsb2Nr'), _d('bWluZWNyYWZ0OmFuY2llbnRfZGVicmlz'): _d('YW5jaWVudF9kZWJyaXM='), _d('bWluZWNyYWZ0OndoaXRlX2NhcnBldA=='): _d('d2hpdGVfY2FycGV0'), _d('bWluZWNyYWZ0Om9yYW5nZV9jYXJwZXQ='): _d('b3JhbmdlX2NhcnBldA=='), _d('bWluZWNyYWZ0Om1hZ2VudGFfY2FycGV0'): _d('bWFnZW50YV9jYXJwZXQ='), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY2FycGV0'): _d('bGlnaHRfYmx1ZV9jYXJwZXQ='), _d('bWluZWNyYWZ0OnllbGxvd19jYXJwZXQ='): _d('eWVsbG93X2NhcnBldA=='), _d('bWluZWNyYWZ0OmxpbWVfY2FycGV0'): _d('bGltZV9jYXJwZXQ='), _d('bWluZWNyYWZ0OnBpbmtfY2FycGV0'): _d('cGlua19jYXJwZXQ='), _d('bWluZWNyYWZ0OmdyYXlfY2FycGV0'): _d('Z3JheV9jYXJwZXQ='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY2FycGV0'): _d('bGlnaHRfZ3JheV9jYXJwZXQ='), _d('bWluZWNyYWZ0OmN5YW5fY2FycGV0'): _d('Y3lhbl9jYXJwZXQ='), _d('bWluZWNyYWZ0OnB1cnBsZV9jYXJwZXQ='): _d('cHVycGxlX2NhcnBldA=='), _d('bWluZWNyYWZ0OmJsdWVfY2FycGV0'): _d('Ymx1ZV9jYXJwZXQ='), _d('bWluZWNyYWZ0OmJyb3duX2NhcnBldA=='): _d('YnJvd25fY2FycGV0'), _d('bWluZWNyYWZ0OmdyZWVuX2NhcnBldA=='): _d('Z3JlZW5fY2FycGV0'), _d('bWluZWNyYWZ0OnJlZF9jYXJwZXQ='): _d('cmVkX2NhcnBldA=='), _d('bWluZWNyYWZ0OmJsYWNrX2NhcnBldA=='): _d('YmxhY2tfY2FycGV0'), _d('bWluZWNyYWZ0OndoaXRlX2NvbmNyZXRlX3Bvd2Rlcg=='): _d('d2hpdGVfY29uY3JldGVfcG93ZGVy'), _d('bWluZWNyYWZ0Om9yYW5nZV9jb25jcmV0ZV9wb3dkZXI='): _d('b3JhbmdlX2NvbmNyZXRlX3Bvd2Rlcg=='), _d('bWluZWNyYWZ0Om1hZ2VudGFfY29uY3JldGVfcG93ZGVy'): _d('bWFnZW50YV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfY29uY3JldGVfcG93ZGVy'): _d('bGlnaHRfYmx1ZV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OnllbGxvd19jb25jcmV0ZV9wb3dkZXI='): _d('eWVsbG93X2NvbmNyZXRlX3Bvd2Rlcg=='), _d('bWluZWNyYWZ0OmxpbWVfY29uY3JldGVfcG93ZGVy'): _d('bGltZV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OnBpbmtfY29uY3JldGVfcG93ZGVy'): _d('cGlua19jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OmdyYXlfY29uY3JldGVfcG93ZGVy'): _d('Z3JheV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfY29uY3JldGVfcG93ZGVy'): _d('bGlnaHRfZ3JheV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OmN5YW5fY29uY3JldGVfcG93ZGVy'): _d('Y3lhbl9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OnB1cnBsZV9jb25jcmV0ZV9wb3dkZXI='): _d('cHVycGxlX2NvbmNyZXRlX3Bvd2Rlcg=='), _d('bWluZWNyYWZ0OmJsdWVfY29uY3JldGVfcG93ZGVy'): _d('Ymx1ZV9jb25jcmV0ZV9wb3dkZXI='), _d('bWluZWNyYWZ0OmJyb3duX2NvbmNyZXRlX3Bvd2Rlcg=='): _d('YnJvd25fY29uY3JldGVfcG93ZGVy'), _d('bWluZWNyYWZ0OmdyZWVuX2NvbmNyZXRlX3Bvd2Rlcg=='): _d('Z3JlZW5fY29uY3JldGVfcG93ZGVy'), _d('bWluZWNyYWZ0OnJlZF9jb25jcmV0ZV9wb3dkZXI='): _d('cmVkX2NvbmNyZXRlX3Bvd2Rlcg=='), _d('bWluZWNyYWZ0OmJsYWNrX2NvbmNyZXRlX3Bvd2Rlcg=='): _d('YmxhY2tfY29uY3JldGVfcG93ZGVy'), _d('bWluZWNyYWZ0OmNyaW1zb25fbnlsaXVt'): _d('Y3JpbXNvbl9ueWxpdW0='), _d('bWluZWNyYWZ0OndhcnBlZF9ueWxpdW0='): _d('d2FycGVkX255bGl1bQ=='), _d('bWluZWNyYWZ0Om5ldGhlcl9zcHJvdXRz'): _d('bmV0aGVyX3Nwcm91dHM='), _d('bWluZWNyYWZ0OmNyaW1zb25faHlwaGFl'): _d('Y3JpbXNvbl9oeXBoYWU='), _d('bWluZWNyYWZ0OndhcnBlZF9oeXBoYWU='): _d('d2FycGVkX2h5cGhhZQ=='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX2NyaW1zb25faHlwaGFl'): _d('c3RyaXBwZWRfY3JpbXNvbl9oeXBoYWU='), _d('bWluZWNyYWZ0OnN0cmlwcGVkX3dhcnBlZF9oeXBoYWU='): _d('c3RyaXBwZWRfd2FycGVkX2h5cGhhZQ=='), _d('bWluZWNyYWZ0OndoaXRlX2dsYXplZF90ZXJyYWNvdHRh'): _d('d2hpdGVfZ2xhemVkX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0Om9yYW5nZV9nbGF6ZWRfdGVycmFjb3R0YQ=='): _d('b3JhbmdlX2dsYXplZF90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0Om1hZ2VudGFfZ2xhemVkX3RlcnJhY290dGE='): _d('bWFnZW50YV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfZ2xhemVkX3RlcnJhY290dGE='): _d('bGlnaHRfYmx1ZV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OnllbGxvd19nbGF6ZWRfdGVycmFjb3R0YQ=='): _d('eWVsbG93X2dsYXplZF90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmxpbWVfZ2xhemVkX3RlcnJhY290dGE='): _d('bGltZV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OnBpbmtfZ2xhemVkX3RlcnJhY290dGE='): _d('cGlua19nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmdyYXlfZ2xhemVkX3RlcnJhY290dGE='): _d('Z3JheV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfZ2xhemVkX3RlcnJhY290dGE='): _d('bGlnaHRfZ3JheV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmN5YW5fZ2xhemVkX3RlcnJhY290dGE='): _d('Y3lhbl9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OnB1cnBsZV9nbGF6ZWRfdGVycmFjb3R0YQ=='): _d('cHVycGxlX2dsYXplZF90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmJsdWVfZ2xhemVkX3RlcnJhY290dGE='): _d('Ymx1ZV9nbGF6ZWRfdGVycmFjb3R0YQ=='), _d('bWluZWNyYWZ0OmJyb3duX2dsYXplZF90ZXJyYWNvdHRh'): _d('YnJvd25fZ2xhemVkX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OmdyZWVuX2dsYXplZF90ZXJyYWNvdHRh'): _d('Z3JlZW5fZ2xhemVkX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OnJlZF9nbGF6ZWRfdGVycmFjb3R0YQ=='): _d('cmVkX2dsYXplZF90ZXJyYWNvdHRh'), _d('bWluZWNyYWZ0OmJsYWNrX2dsYXplZF90ZXJyYWNvdHRh'): _d('YmxhY2tfZ2xhemVkX3RlcnJhY290dGE='), _d('bWluZWNyYWZ0OndoaXRlX3N0YWluZWRfZ2xhc3NfcGFuZQ=='): _d('d2hpdGVfc3RhaW5lZF9nbGFzc19wYW5l'), _d('bWluZWNyYWZ0Om9yYW5nZV9zdGFpbmVkX2dsYXNzX3BhbmU='): _d('b3JhbmdlX3N0YWluZWRfZ2xhc3NfcGFuZQ=='), _d('bWluZWNyYWZ0Om1hZ2VudGFfc3RhaW5lZF9nbGFzc19wYW5l'): _d('bWFnZW50YV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OmxpZ2h0X2JsdWVfc3RhaW5lZF9nbGFzc19wYW5l'): _d('bGlnaHRfYmx1ZV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OnllbGxvd19zdGFpbmVkX2dsYXNzX3BhbmU='): _d('eWVsbG93X3N0YWluZWRfZ2xhc3NfcGFuZQ=='), _d('bWluZWNyYWZ0OmxpbWVfc3RhaW5lZF9nbGFzc19wYW5l'): _d('bGltZV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OnBpbmtfc3RhaW5lZF9nbGFzc19wYW5l'): _d('cGlua19zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OmdyYXlfc3RhaW5lZF9nbGFzc19wYW5l'): _d('Z3JheV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfc3RhaW5lZF9nbGFzc19wYW5l'): _d('bGlnaHRfZ3JheV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OmN5YW5fc3RhaW5lZF9nbGFzc19wYW5l'): _d('Y3lhbl9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OnB1cnBsZV9zdGFpbmVkX2dsYXNzX3BhbmU='): _d('cHVycGxlX3N0YWluZWRfZ2xhc3NfcGFuZQ=='), _d('bWluZWNyYWZ0OmJsdWVfc3RhaW5lZF9nbGFzc19wYW5l'): _d('Ymx1ZV9zdGFpbmVkX2dsYXNzX3BhbmU='), _d('bWluZWNyYWZ0OmJyb3duX3N0YWluZWRfZ2xhc3NfcGFuZQ=='): _d('YnJvd25fc3RhaW5lZF9nbGFzc19wYW5l'), _d('bWluZWNyYWZ0OmdyZWVuX3N0YWluZWRfZ2xhc3NfcGFuZQ=='): _d('Z3JlZW5fc3RhaW5lZF9nbGFzc19wYW5l'), _d('bWluZWNyYWZ0OnJlZF9zdGFpbmVkX2dsYXNzX3BhbmU='): _d('cmVkX3N0YWluZWRfZ2xhc3NfcGFuZQ=='), _d('bWluZWNyYWZ0OmJsYWNrX3N0YWluZWRfZ2xhc3NfcGFuZQ=='): _d('YmxhY2tfc3RhaW5lZF9nbGFzc19wYW5l')}
_z10 = {_d('bWluZWNyYWZ0Ondvb2Rlbl9zbGFi'): _d('b2FrX3NsYWI='), _d('bWluZWNyYWZ0OnRhbGxncmFzcw=='): _d('dGFsbGdyYXNz'), _d('bWluZWNyYWZ0OnJlZWRz'): _d('cmVlZHM='), _d('bWluZWNyYWZ0OnNub3dfbGF5ZXI='): _d('c25vd19sYXllcg=='), _d('bWluZWNyYWZ0OndhbGxfc2lnbg=='): _d('d2FsbF9zaWdu'), _d('bWluZWNyYWZ0OnN0YW5kaW5nX3NpZ24='): _d('c3RhbmRpbmdfc2lnbg=='), _d('bWluZWNyYWZ0OmJlZA=='): _d('YmVk'), _d('bWluZWNyYWZ0Om1vbnN0ZXJfZWdn'): _d('bW9uc3Rlcl9lZ2c='), _d('bWluZWNyYWZ0OnJlZF9mbG93ZXI='): _d('cG9wcHk='), _d('bWluZWNyYWZ0OmFjdGl2YXRvcl9yYWls'): _d('YWN0aXZhdG9yX3JhaWw='), _d('bWluZWNyYWZ0OmRldGVjdG9yX3JhaWw='): _d('ZGV0ZWN0b3JfcmFpbA=='), _d('bWluZWNyYWZ0OnJhaWw='): _d('cmFpbA=='), _d('bWluZWNyYWZ0OndhdGVybGlseQ=='): _d('d2F0ZXJsaWx5'), _d('bWluZWNyYWZ0OndlYg=='): _d('d2Vi'), _d('bWluZWNyYWZ0Ondvb2Rlbl9idXR0b24='): _d('d29vZGVuX2J1dHRvbg=='), _d('bWluZWNyYWZ0Om1lbG9uX2Jsb2Nr'): _d('bWVsb25fYmxvY2s='), _d('bWluZWNyYWZ0OnNrdWxs'): _d('c2t1bGw='), _d('bWluZWNyYWZ0OmJyZXdpbmdfc3RhbmQ='): _d('YnJld2luZ19zdGFuZA=='), _d('bWluZWNyYWZ0OnJlZHN0b25lX3dpcmU='): _d('cmVkc3RvbmVfd2lyZQ=='), _d('bWluZWNyYWZ0Om1vc3N5X2NvYmJsZXN0b25l'): _d('bW9zc3lfY29iYmxlc3RvbmU='), _d('bWluZWNyYWZ0Om5ldGhlcl9icmljaw=='): _d('bmV0aGVyX2JyaWNr'), _d('bWluZWNyYWZ0OnJlZF9uZXRoZXJfYnJpY2s='): _d('cmVkX25ldGhlcl9icmljaw=='), _d('bWluZWNyYWZ0OmhhcmRlbmVkX2NsYXk='): _d('aGFyZGVuZWRfY2xheQ=='), _d('bWluZWNyYWZ0OnBvcnRhbA=='): _d('cG9ydGFs'), _d('bWluZWNyYWZ0OmRvdWJsZV9wbGFudA=='): _d('ZG91YmxlX3BsYW50'), _d('bWluZWNyYWZ0OnRyaXB3aXJl'): _d('dHJpcHdpcmU='), _d('bWluZWNyYWZ0OmZsb3dlcl9wb3Q='): _d('Zmxvd2VyX3BvdA=='), _d('bWluZWNyYWZ0OmVuZF9wb3J0YWxfZnJhbWU='): _d('ZW5kX3BvcnRhbF9mcmFtZQ=='), _d('bWluZWNyYWZ0OmVuZF9wb3J0YWw='): _d('ZW5kX3BvcnRhbA=='), _d('bWluZWNyYWZ0OnN0cnVjdHVyZV9ibG9jaw=='): _d('c3RydWN0dXJlX2Jsb2Nr'), _d('bWluZWNyYWZ0OnN0cnVjdHVyZV92b2lk'): _d('c3RydWN0dXJlX3ZvaWQ='), _d('bWluZWNyYWZ0OmxpdF9yZWRzdG9uZV9sYW1w'): _d('cmVkc3RvbmVfbGFtcA=='), _d('bWluZWNyYWZ0OmJhcnJpZXI='): _d('YmFycmllcg=='), _d('bWluZWNyYWZ0OnBvd2VyZWRfcmVwZWF0ZXI='): _d('cmVwZWF0ZXI='), _d('bWluZWNyYWZ0OnVubGl0X3JlZHN0b25lX3RvcmNo'): _d('cmVkc3RvbmVfdG9yY2g='), _d('bWluZWNyYWZ0OmNvbW1hbmRfYmxvY2s='): _d('Y29tbWFuZF9ibG9jaw=='), _d('bWluZWNyYWZ0OndlaWdodGVkX3ByZXNzdXJlX3BsYXRlX2hlYXZ5'): _d('d2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGVfaGVhdnk='), _d('bWluZWNyYWZ0OndlaWdodGVkX3ByZXNzdXJlX3BsYXRlX2xpZ2h0'): _d('d2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGVfbGlnaHQ='), _d('bWluZWNyYWZ0OmxpZ2h0X2dyYXlfc2h1bGtlcl9ib3g='): _d('bGlnaHRfZ3JheV9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OmNhcnJvdA=='): _d('Y2Fycm90'), _d('bWluZWNyYWZ0OnBvdGF0bw=='): _d('cG90YXRv'), _d('bWluZWNyYWZ0OmNha2U='): _d('Y2FrZQ=='), _d('bWluZWNyYWZ0OmdyYXNzX3BhdGg='): _d('Z3Jhc3NfcGF0aA=='), _d('bWluZWNyYWZ0OmRlYWRidXNo'): _d('ZGVhZGJ1c2g='), _d('bWluZWNyYWZ0Ondvb2Rlbl9wcmVzc3VyZV9wbGF0ZQ=='): _d('d29vZGVuX3ByZXNzdXJlX3BsYXRl'), _d('bWluZWNyYWZ0OnN0b25lX3ByZXNzdXJlX3BsYXRl'): _d('c3RvbmVfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OmxpZ2h0X3dlaWdodGVkX3ByZXNzdXJlX3BsYXRl'): _d('bGlnaHRfd2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0OmhlYXZ5X3dlaWdodGVkX3ByZXNzdXJlX3BsYXRl'): _d('aGVhdnlfd2VpZ2h0ZWRfcHJlc3N1cmVfcGxhdGU='), _d('bWluZWNyYWZ0Ondvb2Rlbl9kb29y'): _d('d29vZGVuX2Rvb3I='), _d('bWluZWNyYWZ0Omlyb25fZG9vcg=='): _d('aXJvbl9kb29y'), _d('bWluZWNyYWZ0Om9ha19kb29y'): _d('b2FrX2Rvb3I='), _d('bWluZWNyYWZ0OnNwcnVjZV9kb29y'): _d('c3BydWNlX2Rvb3I='), _d('bWluZWNyYWZ0OmJpcmNoX2Rvb3I='): _d('YmlyY2hfZG9vcg=='), _d('bWluZWNyYWZ0Omp1bmdsZV9kb29y'): _d('anVuZ2xlX2Rvb3I='), _d('bWluZWNyYWZ0OmFjYWNpYV9kb29y'): _d('YWNhY2lhX2Rvb3I='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2Rvb3I='): _d('ZGFya19vYWtfZG9vcg=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2Rvb3I='): _d('bWFuZ3JvdmVfZG9vcg=='), _d('bWluZWNyYWZ0OmNoZXJyeV9kb29y'): _d('Y2hlcnJ5X2Rvb3I='), _d('bWluZWNyYWZ0OmNyaW1zb25fZG9vcg=='): _d('Y3JpbXNvbl9kb29y'), _d('bWluZWNyYWZ0OndhcnBlZF9kb29y'): _d('d2FycGVkX2Rvb3I='), _d('bWluZWNyYWZ0Om9ha19mZW5jZQ=='): _d('b2FrX2ZlbmNl'), _d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZQ=='): _d('c3BydWNlX2ZlbmNl'), _d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNl'): _d('YmlyY2hfZmVuY2U='), _d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZQ=='): _d('anVuZ2xlX2ZlbmNl'), _d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZQ=='): _d('YWNhY2lhX2ZlbmNl'), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNl'): _d('ZGFya19vYWtfZmVuY2U='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2ZlbmNl'): _d('bWFuZ3JvdmVfZmVuY2U='), _d('bWluZWNyYWZ0OmNoZXJyeV9mZW5jZQ=='): _d('Y2hlcnJ5X2ZlbmNl'), _d('bWluZWNyYWZ0Om5ldGhlcl9icmlja19mZW5jZQ=='): _d('bmV0aGVyX2JyaWNrX2ZlbmNl'), _d('bWluZWNyYWZ0OmNyaW1zb25fZmVuY2U='): _d('Y3JpbXNvbl9mZW5jZQ=='), _d('bWluZWNyYWZ0OndhcnBlZF9mZW5jZQ=='): _d('d2FycGVkX2ZlbmNl'), _d('bWluZWNyYWZ0Om9ha19mZW5jZV9nYXRl'): _d('b2FrX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OnNwcnVjZV9mZW5jZV9nYXRl'): _d('c3BydWNlX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmJpcmNoX2ZlbmNlX2dhdGU='): _d('YmlyY2hfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0Omp1bmdsZV9mZW5jZV9nYXRl'): _d('anVuZ2xlX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmFjYWNpYV9mZW5jZV9nYXRl'): _d('YWNhY2lhX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2ZlbmNlX2dhdGU='): _d('ZGFya19vYWtfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2ZlbmNlX2dhdGU='): _d('bWFuZ3JvdmVfZmVuY2VfZ2F0ZQ=='), _d('bWluZWNyYWZ0OmNyaW1zb25fZmVuY2VfZ2F0ZQ=='): _d('Y3JpbXNvbl9mZW5jZV9nYXRl'), _d('bWluZWNyYWZ0OndhcnBlZF9mZW5jZV9nYXRl'): _d('d2FycGVkX2ZlbmNlX2dhdGU='), _d('bWluZWNyYWZ0Om9ha190cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OnNwcnVjZV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmJpcmNoX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Omp1bmdsZV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmFjYWNpYV90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX3RyYXBkb29y'): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0Omlyb25fdHJhcGRvb3I='): _d('aXJvbl90cmFwZG9vcg=='), _d('bWluZWNyYWZ0OmNyaW1zb25fdHJhcGRvb3I='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OndhcnBlZF90cmFwZG9vcg=='): _d('dHJhcGRvb3I='), _d('bWluZWNyYWZ0OmJpcmNoX2J1dHRvbg=='): _d('YmlyY2hfYnV0dG9u'), _d('bWluZWNyYWZ0Omp1bmdsZV9idXR0b24='): _d('anVuZ2xlX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmFjYWNpYV9idXR0b24='): _d('YWNhY2lhX2J1dHRvbg=='), _d('bWluZWNyYWZ0OmRhcmtfb2FrX2J1dHRvbg=='): _d('ZGFya19vYWtfYnV0dG9u'), _d('bWluZWNyYWZ0Om1hbmdyb3ZlX2J1dHRvbg=='): _d('bWFuZ3JvdmVfYnV0dG9u'), _d('bWluZWNyYWZ0OmNoZXJyeV9idXR0b24='): _d('Y2hlcnJ5X2J1dHRvbg=='), _d('bWluZWNyYWZ0OmNyaW1zb25fYnV0dG9u'): _d('Y3JpbXNvbl9idXR0b24='), _d('bWluZWNyYWZ0OndhcnBlZF9idXR0b24='): _d('d2FycGVkX2J1dHRvbg=='), _d('bWluZWNyYWZ0OnBvbGlzaGVkX2JsYWNrc3RvbmVfYnV0dG9u'): _d('cG9saXNoZWRfYmxhY2tzdG9uZV9idXR0b24='), _d('bWluZWNyYWZ0OnBvd2VyZWRfcmFpbA=='): _d('cG93ZXJlZF9yYWls'), _d('bWluZWNyYWZ0OmNyYWZ0aW5nX3RhYmxl'): _d('Y3JhZnRpbmdfdGFibGU='), _d('bWluZWNyYWZ0OmVuY2hhbnRpbmdfdGFibGU='): _d('ZW5jaGFudGluZ190YWJsZQ=='), _d('bWluZWNyYWZ0OmZ1cm5hY2U='): _d('ZnVybmFjZQ=='), _d('bWluZWNyYWZ0OmxpdF9mdXJuYWNl'): _d('ZnVybmFjZQ=='), _d('bWluZWNyYWZ0OmJsYXN0X2Z1cm5hY2U='): _d('Ymxhc3RfZnVybmFjZQ=='), _d('bWluZWNyYWZ0OnNtb2tlcg=='): _d('c21va2Vy'), _d('bWluZWNyYWZ0OmFudmls'): _d('YW52aWw='), _d('bWluZWNyYWZ0OmNoaXBwZWRfYW52aWw='): _d('YW52aWw='), _d('bWluZWNyYWZ0OmRhbWFnZWRfYW52aWw='): _d('YW52aWw='), _d('bWluZWNyYWZ0OmdyaW5kc3RvbmU='): _d('Z3JpbmRzdG9uZQ=='), _d('bWluZWNyYWZ0OnN0b25lY3V0dGVy'): _d('c3RvbmVjdXR0ZXI='), _d('bWluZWNyYWZ0OmxlY3Rlcm4='): _d('bGVjdGVybg=='), _d('bWluZWNyYWZ0OmNhcnRvZ3JhcGh5X3RhYmxl'): _d('Y2FydG9ncmFwaHlfdGFibGU='), _d('bWluZWNyYWZ0OmZsZXRjaGluZ190YWJsZQ=='): _d('ZmxldGNoaW5nX3RhYmxl'), _d('bWluZWNyYWZ0OnNtaXRoaW5nX3RhYmxl'): _d('c21pdGhpbmdfdGFibGU='), _d('bWluZWNyYWZ0Omxvb20='): _d('bG9vbQ=='), _d('bWluZWNyYWZ0OmNvbXBvc3Rlcg=='): _d('Y29tcG9zdGVy'), _d('bWluZWNyYWZ0OmJhcnJlbA=='): _d('YmFycmVs'), _d('bWluZWNyYWZ0OmNhdWxkcm9u'): _d('Y2F1bGRyb24='), _d('bWluZWNyYWZ0OmJyZXdpbmdfc3RhbmQ='): _d('YnJld2luZ19zdGFuZA=='), _d('bWluZWNyYWZ0OmJlYWNvbg=='): _d('YmVhY29u'), _d('bWluZWNyYWZ0OmNvbmR1aXQ='): _d('Y29uZHVpdA=='), _d('bWluZWNyYWZ0OmVuZGVyX2NoZXN0'): _d('ZW5kZXJfY2hlc3Q='), _d('bWluZWNyYWZ0OnNodWxrZXJfYm94'): _d('c2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0OndoaXRlX3NodWxrZXJfYm94'): _d('d2hpdGVfc2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0Om9yYW5nZV9zaHVsa2VyX2JveA=='): _d('b3JhbmdlX3NodWxrZXJfYm94'), _d('bWluZWNyYWZ0Om1hZ2VudGFfc2h1bGtlcl9ib3g='): _d('bWFnZW50YV9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OnllbGxvd19zaHVsa2VyX2JveA=='): _d('eWVsbG93X3NodWxrZXJfYm94'), _d('bWluZWNyYWZ0OmxpbWVfc2h1bGtlcl9ib3g='): _d('bGltZV9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OnBpbmtfc2h1bGtlcl9ib3g='): _d('cGlua19zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OmdyYXlfc2h1bGtlcl9ib3g='): _d('Z3JheV9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OmN5YW5fc2h1bGtlcl9ib3g='): _d('Y3lhbl9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OnB1cnBsZV9zaHVsa2VyX2JveA=='): _d('cHVycGxlX3NodWxrZXJfYm94'), _d('bWluZWNyYWZ0OmJsdWVfc2h1bGtlcl9ib3g='): _d('Ymx1ZV9zaHVsa2VyX2JveA=='), _d('bWluZWNyYWZ0OmJyb3duX3NodWxrZXJfYm94'): _d('YnJvd25fc2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0OmdyZWVuX3NodWxrZXJfYm94'): _d('Z3JlZW5fc2h1bGtlcl9ib3g='), _d('bWluZWNyYWZ0OnJlZF9zaHVsa2VyX2JveA=='): _d('cmVkX3NodWxrZXJfYm94'), _d('bWluZWNyYWZ0OmJsYWNrX3NodWxrZXJfYm94'): _d('YmxhY2tfc2h1bGtlcl9ib3g=')}

def _z09(name, bid, d):
    _d('5bCG5pen5qC85byPIGRhdGEg5YC857yW56CB5Li65pa55Z2X54q25oCB77yM5L6bIGdldF9iZWRyb2NrX2lkIOS/neeVmeaWueWQkQ==')
    if _d('Ww==') in name:
        return name
    if bid in (53, 67, 108, 109, 114, 128, 134, 135, 136, 156, 163, 164, 180):
        fmap = {0: _d('ZWFzdA=='), 1: _d('d2VzdA=='), 2: _d('c291dGg='), 3: _d('bm9ydGg=')}
        h = _d('dG9w') if d & 4 else _d('Ym90dG9t')
        return f"{name}{_d('W2ZhY2luZz0=')}{fmap.get(d & 3, _d('ZWFzdA=='))}{_d('LGhhbGY9')}{h}{_d('XQ==')}"
    if bid in (23, 61, 62, 158):
        fmap = {2: _d('bm9ydGg='), 3: _d('c291dGg='), 4: _d('d2VzdA=='), 5: _d('ZWFzdA==')}
        return f"{name}{_d('W2ZhY2luZz0=')}{fmap.get(d, _d('bm9ydGg='))}{_d('XQ==')}"
    if bid == 50:
        fmap = {1: _d('ZWFzdA=='), 2: _d('d2VzdA=='), 3: _d('c291dGg='), 4: _d('bm9ydGg='), 5: _d('dXA=')}
        f = fmap.get(d, _d('dXA='))
        return f"{name}{_d('W2ZhY2luZz0=')}{f}{_d('XQ==')}" if d != 5 else f"{name}{_d('W2ZhY2luZz11cF0=')}"
    if bid in (75, 76):
        fmap = {1: _d('ZWFzdA=='), 2: _d('d2VzdA=='), 3: _d('c291dGg='), 4: _d('bm9ydGg='), 5: _d('dXA=')}
        t = _d('cmVkc3RvbmVfd2FsbF90b3JjaA==') if d != 5 else _d('cmVkc3RvbmVfdG9yY2g=')
        return f"{_d('bWluZWNyYWZ0Og==')}{t}{_d('W2ZhY2luZz0=')}{fmap.get(d, _d('dXA='))}{_d('XQ==')}"
    if bid == 65:
        fmap = {2: _d('bm9ydGg='), 3: _d('c291dGg='), 4: _d('d2VzdA=='), 5: _d('ZWFzdA==')}
        return f"{name}{_d('W2ZhY2luZz0=')}{fmap.get(d, _d('bm9ydGg='))}{_d('XQ==')}"
    if bid in (17, 162):
        amap = {0: _d('eQ=='), 4: _d('eA=='), 8: _d('eg==')}
        return f"{name}{_d('W2F4aXM9')}{amap.get(d & 12, _d('eQ=='))}{_d('XQ==')}"
    if bid in (96, 167):
        fmap = {0: _d('bm9ydGg='), 1: _d('c291dGg='), 2: _d('d2VzdA=='), 3: _d('ZWFzdA==')}
        h = _d('dG9w') if d & 4 else _d('Ym90dG9t')
        return f"{name}{_d('W2ZhY2luZz0=')}{fmap.get(d & 3, _d('bm9ydGg='))}{_d('LGhhbGY9')}{h}{_d('XQ==')}"
    if bid in (64, 71, 193, 194, 195, 196, 197):
        fmap = {0: _d('ZWFzdA=='), 1: _d('c291dGg='), 2: _d('d2VzdA=='), 3: _d('bm9ydGg=')}
        op = _d('dHJ1ZQ==') if d & 4 else _d('ZmFsc2U=')
        hh = _d('dXBwZXI=') if d & 8 else _d('bG93ZXI=')
        return f"{name}{_d('W2ZhY2luZz0=')}{fmap.get(d & 3, _d('ZWFzdA=='))}{_d('LGhhbGY9')}{hh}{_d('LG9wZW49')}{op}{_d('XQ==')}"
    return name

def _z11(java_id):
    _d('6Kej5p6QIFtrZXk9dmFsdWUsa2V5Mj12YWx1ZTJdIOaWueWdl+eKtuaAge+8jOi/lOWbniAoY2xlYW5faWQsIHN0YXRlc19kaWN0KQ==')
    if _d('Ww==') not in java_id:
        return (java_id, {})
    (name, raw) = java_id.split(_d('Ww=='), 1)
    raw = raw.rstrip(_d('XQ=='))
    states = {}
    for pair in raw.split(_d('LA==')):
        if _d('PQ==') in pair:
            (k, v) = pair.split(_d('PQ=='), 1)
            states[k.strip()] = v.strip()
    return (name, states)

def _z15(block_name, states):
    _d('5bCG5pa55Z2X54q25oCB5pig5bCE5Li65Z+65bKp54mIIGRhdGEg5YC8')
    facing = states.get(_d('ZmFjaW5n'), '')
    half = states.get(_d('aGFsZg=='), '')
    axis = states.get(_d('YXhpcw=='), '')
    if block_name.endswith(_d('X3N0YWlycw==')) or block_name == _d('bWluZWNyYWZ0Om9ha19zdGFpcnM='):
        f_map = {_d('ZWFzdA=='): 0, _d('d2VzdA=='): 1, _d('c291dGg='): 2, _d('bm9ydGg='): 3}
        h_map = {_d('Ym90dG9t'): 0, _d('dG9w'): 4}
        return f_map.get(facing, 0) | h_map.get(half, 0)
    if block_name in (_d('ZnVybmFjZQ=='), _d('ZGlzcGVuc2Vy'), _d('ZHJvcHBlcg=='), _d('bWluZWNyYWZ0OmZ1cm5hY2U='), _d('bWluZWNyYWZ0OmRpc3BlbnNlcg=='), _d('bWluZWNyYWZ0OmRyb3BwZXI='), _d('bWluZWNyYWZ0OmxpdF9mdXJuYWNl')):
        f_map = {_d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 2)
    if block_name in (_d('dG9yY2g='), _d('d2FsbF90b3JjaA=='), _d('cmVkc3RvbmVfdG9yY2g='), _d('c291bF90b3JjaA=='), _d('bWluZWNyYWZ0OnRvcmNo'), _d('bWluZWNyYWZ0OndhbGxfdG9yY2g='), _d('bWluZWNyYWZ0OnJlZHN0b25lX3RvcmNo'), _d('bWluZWNyYWZ0OnNvdWxfdG9yY2g='), _d('bWluZWNyYWZ0OnNvdWxfd2FsbF90b3JjaA==')):
        if block_name.endswith(_d('d2FsbF90b3JjaA==')) or _d('d2FsbA==') in block_name:
            f_map = {_d('ZWFzdA=='): 1, _d('d2VzdA=='): 2, _d('c291dGg='): 3, _d('bm9ydGg='): 4}
            return f_map.get(facing, 1)
        return 5
    if block_name in (_d('bGFkZGVy'), _d('bWluZWNyYWZ0OmxhZGRlcg==')):
        f_map = {_d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 2)
    if _d('bG9n') in block_name or _d('d29vZA==') in block_name:
        a_map = {_d('eQ=='): 0, _d('eA=='): 4, _d('eg=='): 8}
        return a_map.get(axis, 0)
    if _d('dHJhcGRvb3I=') in block_name:
        f_map = {_d('c291dGg='): 0, _d('d2VzdA=='): 1, _d('bm9ydGg='): 2, _d('ZWFzdA=='): 3}
        h_map = {_d('Ym90dG9t'): 0, _d('dG9w'): 4}
        return f_map.get(facing, 0) | h_map.get(half, 0)
    if _d('ZG9vcg==') in block_name:
        h_map = {_d('bG93ZXI='): 0, _d('dXBwZXI='): 8}
        f_map = {_d('ZWFzdA=='): 0, _d('c291dGg='): 1, _d('d2VzdA=='): 2, _d('bm9ydGg='): 3}
        data = h_map.get(half, 0)
        if half == _d('bG93ZXI='):
            data |= f_map.get(facing, 0)
            if states.get(_d('b3Blbg==')) == _d('dHJ1ZQ=='):
                data |= 4
        return data
    if block_name in (_d('Y2hlc3Q='), _d('dHJhcHBlZF9jaGVzdA=='), _d('ZW5kZXJfY2hlc3Q='), _d('bWluZWNyYWZ0OmNoZXN0'), _d('bWluZWNyYWZ0OnRyYXBwZWRfY2hlc3Q='), _d('bWluZWNyYWZ0OmVuZGVyX2NoZXN0')):
        f_map = {_d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 2)
    if _d('YmVk') in block_name:
        f_map = {_d('c291dGg='): 0, _d('d2VzdA=='): 1, _d('bm9ydGg='): 2, _d('ZWFzdA=='): 3}
        data = f_map.get(facing, 0)
        if states.get(_d('cGFydA==')) == _d('aGVhZA=='):
            data |= 8
        return data
    if _d('cGlzdG9u') in block_name or _d('c3RpY2t5X3Bpc3Rvbg==') in block_name:
        f_map = {_d('ZG93bg=='): 0, _d('dXA='): 1, _d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 1)
    if _d('Y29tbWFuZF9ibG9jaw==') in block_name or _d('Y2hhaW5fY29tbWFuZF9ibG9jaw==') in block_name or _d('cmVwZWF0aW5nX2NvbW1hbmRfYmxvY2s=') in block_name:
        f_map = {_d('ZG93bg=='): 0, _d('dXA='): 1, _d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 0)
    if _d('aG9wcGVy') in block_name:
        f_map = {_d('ZG93bg=='): 0, _d('bm9ydGg='): 2, _d('c291dGg='): 3, _d('d2VzdA=='): 4, _d('ZWFzdA=='): 5}
        return f_map.get(facing, 0)
    return None

def _z00(java_base, states):
    _d('5rS75p2/6ZeoOiDln7rlsqnniYjnu5/kuIDnlKggdHJhcGRvb3IgKyB3b29kX3R5cGUg54q25oCBICjlhbzlrrnlhajpg6ggMS4yMSsp')
    name = java_base.split(_d('Og=='))[-1]
    if name == _d('aXJvbl90cmFwZG9vcg=='):
        (block, wt) = (_d('aXJvbl90cmFwZG9vcg=='), None)
    else:
        wt = name[:-9] if name.endswith(_d('X3RyYXBkb29y')) else _d('b2Fr')
        if not wt:
            wt = _d('b2Fr')
        block = _d('dHJhcGRvb3I=')
    f_map = {_d('c291dGg='): 0, _d('d2VzdA=='): 1, _d('bm9ydGg='): 2, _d('ZWFzdA=='): 3}
    direction = f_map.get(states.get(_d('ZmFjaW5n'), _d('bm9ydGg=')), 0)
    upside = _d('dHJ1ZQ==') if states.get(_d('aGFsZg==')) == _d('dG9w') else _d('ZmFsc2U=')
    openb = _d('dHJ1ZQ==') if states.get(_d('b3Blbg==')) == _d('dHJ1ZQ==') else _d('ZmFsc2U=')
    sb = []
    if wt:
        sb.append(_d('Indvb2RfdHlwZSI9IiVzIg==') % wt)
    sb.append(_d('ImRpcmVjdGlvbiI9JWQ=') % direction)
    sb.append(_d('InVwc2lkZV9kb3duX2JpdCI9JXM=') % upside)
    sb.append(_d('Im9wZW5fYml0Ij0lcw==') % openb)
    return _d('JXNbJXNd') % (block, _d('LA==').join(sb))

def _z01(java_id):
    _d('SmF2YSBJRCAtPiBCZWRyb2NrIElEICjkv53nlZkgZGF0YSDlgLzku6Xkv53or4HmlrnlkJHmraPnoa4p')
    raw_clean = java_id.split(_d('Og=='))[-1] if _d('Og==') in java_id else java_id
    (base_name, states) = _z11(java_id)
    clean = base_name.split(_d('Og=='))[-1] if _d('Og==') in base_name else base_name
    if _d('dHJhcGRvb3I=') in clean:
        return _z00(base_name, states)
    if java_id in _z03:
        result = _z03[java_id]
    elif base_name in _z03:
        result = _z03[base_name]
    elif java_id in _z10:
        result = _z10[java_id]
    elif base_name in _z10:
        result = _z10[base_name]
    else:
        result = clean
    if states:
        data = _z15(base_name, states)
        if data is not None:
            result = f"{result.split()[0]}{_d('IA==')}{data}" if result else clean
    return result

def compress_blocks(blocks, width, length):
    _d('IDJEIGZpbGwgCgogICAgKFkpIFhaIAogICAgLSAgTj4xOiAgZmlsbF8yZCAgKCkKICAgIC0gIDEgOiAgc2V0YmxvY2sgCgogICAgOiAKCiAgICBSZXR1cm5zOgogICAgICAgIGxpc3Qgb2YgZGljdDogW3sKICAgICAgICAgICAgJ3knOiBpbnQsICd0eXBlJzogJ2ZpbGxfMmQnfCdzZXRibG9jaycsCiAgICAgICAgICAgICd4MSc6IGludCwgJ3oxJzogaW50LCAneDInOiBpbnQsICd6Mic6IGludCwgICMgCiAgICAgICAgICAgICd4JzogaW50LCAneic6IGludCwgICAgICMgc2V0YmxvY2sgCiAgICAgICAgICAgICdibG9jayc6IHN0ciwgICAgICAgICAgICMgIElECiAgICAgICAgICAgICdqYXZhX2lkJzogc3RyICAgICAgICAgICMgIEphdmEgSUQKICAgICAgICB9XQogICAg')
    layer_grids = defaultdict(lambda : defaultdict(lambda : {}))
    for b in blocks:
        bedrock_id = _z01(b[_d('aWQ=')])
        layer_grids[b[_d('eQ==')]][b[_d('eg==')]][b[_d('eA==')]] = (bedrock_id, b[_d('aWQ=')])
    compressed = []
    total_setblock = 0
    total_fill = 0
    total_covered = 0
    layer_keys = sorted(layer_grids.keys())
    total_layers = len(layer_keys)
    for (idx, y) in enumerate(layer_keys):
        layer = layer_grids[y]
        if (idx + 1) % max(1, total_layers // 5) == 0 or idx == 0 or idx == total_layers - 1:
            print(f"{_d('ICDigKYgIA==')}{idx + 1}{_d('Lw==')}{total_layers}{_d('ICAoeT0=')}{y}{_d('KQ==')}", end=_d('DQ=='))
        grid = []
        for z in range(length):
            row = []
            for x in range(width):
                row.append(layer[z].get(x, None))
            grid.append(row)
        visited = set()
        for z in range(length):
            for x in range(width):
                cell = grid[z][x]
                if cell is None or (x, z) in visited:
                    continue
                (block_id, java_id) = cell
                x_end = x
                while x_end + 1 < width and grid[z][x_end + 1] is not None and (grid[z][x_end + 1][0] == block_id) and ((x_end + 1, z) not in visited):
                    x_end += 1
                z_end = z
                can_expand = True
                while can_expand and z_end + 1 < length:
                    for check_x in range(x, x_end + 1):
                        cell_check = grid[z_end + 1][check_x]
                        if cell_check is None or cell_check[0] != block_id or (check_x, z_end + 1) in visited:
                            can_expand = False
                            break
                    if can_expand:
                        z_end += 1
                for vz in range(z, z_end + 1):
                    for vx in range(x, x_end + 1):
                        visited.add((vx, vz))
                rect_size = (x_end - x + 1) * (z_end - z + 1)
                if x_end > x or z_end > z:
                    compressed.append({_d('eQ=='): y, _d('dHlwZQ=='): _d('ZmlsbF8yZA=='), _d('eDE='): x, _d('ejE='): z, _d('eDI='): x_end, _d('ejI='): z_end, _d('YmxvY2s='): block_id, _d('amF2YV9pZA=='): java_id})
                    total_fill += 1
                    total_covered += rect_size
                else:
                    compressed.append({_d('eQ=='): y, _d('dHlwZQ=='): _d('c2V0YmxvY2s='), _d('eA=='): x, _d('eg=='): z, _d('YmxvY2s='): block_id, _d('amF2YV9pZA=='): java_id})
                    total_setblock += 1
                    total_covered += 1
    compression_ratio = (1 - len(compressed) / len(blocks)) * 100 if blocks else 0
    print(f"{_d('IDJEOg==')}")
    print(f"{_d('ICAgc2V0YmxvY2s6IA==')}{total_setblock}{_d('IHwgZmlsbF8yZDog')}{total_fill}")
    print(f"{_d('ICAgOiA=')}{len(compressed)}{_d('ICgg')}{len(blocks)}{_d('IOKGkiAg')}{compression_ratio:.1f}{_d('JSk=')}")
    return compressed

async def _pv_yield():
    # 让出主线程给浏览器(允许页面重绘/不卡死); 不支持的环境静默跳过
    try:
        import js
        _p = js.Promise.new(lambda resolve, reject: js.setTimeout(resolve, 0))
        await _p
    except Exception:
        pass

async def generate_commands_typed(compressed_entries, file_name, width, length, reverse=False, use_unless=False, scoreboard_name=_d('ZHI='), speed=1, h_tag=_d('aA=='), b_tag=_d('Yg=='), max_chars=10000, tilted=False, armorstand_name=_d('YQ==')):
    _d('IHNldGJsb2NrICsgZXhlY3V0ZSArICArICAKCiAgICA6CiAgICAgIDEuICB0eXBlSWQgKCAzMDAgLCAgZ2xhc3M9MzAwLCBwYW5lPTMwMSAuLi4pCiAgICAgIDIuICB4LT56LT55ICgpCiAgICAgIDMuICB0aWNrIDoKICAgICAgICAgLSA6ICB0eXBlICwgIHN0ZXAgIHR5cGUsICB0eXBlIAogICAgICAgICAtIHVubGVzcygsIGN4L2N6KToKICAgICAgICAgICAqIGI6IGRydGljaysxLCB4LCB1bmxlc3MtdHAraAogICAgICAgICAgICogOiB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17ZHI9IX1dIHJ1biBzZXRibG9jayB+IH4gfiBCTE9DSwogICAg')
    if not compressed_entries:
        print(_d('IA=='))
        return None
    file_name = _z16(file_name)
    (W, L) = (width, length)
    if W <= 0 or L <= 0:
        print(_d('IA=='))
        return None
    block_to_id = {}
    next_id = 300
    for e in compressed_entries:
        b = e[_d('YmxvY2s=')]
        if b not in block_to_id:
            block_to_id[b] = next_id
            next_id += 1
    id_to_block = {v: k for (k, v) in block_to_id.items()}
    (type_min, type_max) = (300, next_id - 1)
    ys = sorted({e[_d('eQ==')] for e in compressed_entries})
    (min_y, max_y) = (ys[0], ys[-1])
    if reverse:
        sweep_ys = list(range(max_y, min_y - 1, -1))
        layer_index = {y: max_y - y for y in sweep_ys}
        startY = max_y
        y_dir = -1
    else:
        sweep_ys = list(range(min_y, max_y + 1))
        layer_index = {y: y - min_y for y in sweep_ys}
        startY = min_y
        y_dir = 1
    H = len(sweep_ys)

    def idx_of(li, x, z):
        return (li * L + z) * W + x
    cmds = []
    cmds.append(_d('Iw==') + _d('PQ==') * 60)
    cmds.append(f"{_d('IyA=')}{file_name}{_d('IHwg')}{len(compressed_entries)}{_d('IHwg')}{W}{_d('eA==')}{H}{_d('eA==')}{L}{_d('IHwg')}{scoreboard_name}")
    cmds.append(_d('Iw==') + _d('PQ==') * 60)
    cmds.append('')
    type_ranges = []
    for e in compressed_entries:
        li = layer_index[e[_d('eQ==')]]
        tid = block_to_id[e[_d('YmxvY2s=')]]
        if e[_d('dHlwZQ==')] in (_d('ZmlsbF8yZA=='), _d('ZmlsbA==')):
            for z in range(e[_d('ejE=')], e[_d('ejI=')] + 1):
                s = idx_of(li, e[_d('eDE=')], z)
                en = idx_of(li, e[_d('eDI=')], z)
                type_ranges.append((s, en, tid))
        else:
            s = idx_of(li, e[_d('eA==')], e[_d('eg==')])
            type_ranges.append((s, s, tid))
    type_ranges.sort(key=lambda r: r[0])
    merged = []
    for (s, en, tid) in type_ranges:
        if merged and merged[-1][2] == tid and (s == merged[-1][1] + 1):
            merged[-1] = (merged[-1][0], en, tid)
        else:
            merged.append((s, en, tid))
    print(f"{_d('ICDlsZXlvIA6IA==')}{len(type_ranges)}{_d('IOKGkiDlkIjlubY6IA==')}{len(merged)}{_d('LCDljovnvKnnjocg')}{(1 - len(merged) / max(len(type_ranges), 1)) * 100:.1f}{_d('JQ==')}")
    standalone_manual = defaultdict(list)
    if use_unless:
        (_W_orig, _L_orig) = (W, L)

        def _c(cmd_str, comment):
            cmds.append(f"{_d('IyA=')}{comment}")
            cmds.append(cmd_str)
        cmds.append(_d('IyBb6ISJ5YayXSBb5peg5p2h5Lu2XSBb57qi55+z5o6n5Yi2XSDkuIDmrKHmgKfmiafooYw='))
        _c(f"{_d('c2NvcmVib2FyZCBvYmplY3RpdmVzIGFkZCA=')}{scoreboard_name}{_d('IGR1bW15')}", f"{_d('5Yib5bu6IA==')}{scoreboard_name}{_d('IOiuoeWIhuadvw==')}")
        _c(_d('c3VtbW9uIGFybW9yX3N0YW5kIH4gfiB+'), _d('5Y+s5ZSkIGgg6auY5bqm5omr5o+P5Zmo'))
        _c(_d('dGFnIEBlW3R5cGU9YXJtb3Jfc3RhbmQsYz0xLHI9Mi41LHRhZz0hYl0gYWRkIGg='), _d('5qCH6K6wIGg='))
        _c(f"{_d('dHAgQGVbdGFnPWgsdHlwZT1hcm1vcl9zdGFuZF0gfiB+')}{startY}{_d('IH4=')}", f"{_d('5Lyg6YCBIGgg5YiwIHk9')}{startY}")
        _c(_d('c3VtbW9uIGFybW9yX3N0YW5kIH4gfiB+'), _d('5Y+s5ZSkIGIg5L2N572u5omr5o+P5Zmo'))
        _c(_d('dGFnIEBlW3R5cGU9YXJtb3Jfc3RhbmQsYz0xLHI9Mi41LHRhZz0haF0gYWRkIGI='), _d('5qCH6K6wIGI='))
        _c(f"{_d('dHAgQGVbdGFnPWIsdHlwZT1hcm1vcl9zdGFuZF0gfiB+')}{startY}{_d('IH4=')}", f"{_d('5Lyg6YCBIGIg5YiwIHk9')}{startY}")
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IDA=')}", _d('aCDorqHmlbDlvZLpm7Y='))
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IDA=')}", _d('YiDorqHmlbDlvZLpm7Y='))
        cmds.append('')
        cmds.append(f"{_d('IyBb5b6q546vXSBb5peg5p2h5Lu2XSBb5L+d5oyB5byA5ZCvXSDpgJ/luqY=')}{speed}{_d('eA==')}")
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIGFkZCBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IA==')}{speed}", f"{_d('aCDorqHmlbAgKw==')}{speed}")
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIGFkZCBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IA==')}{speed}", f"{_d('YiDorqHmlbAgKw==')}{speed}")
        cmds.append('')
        cmds.append(_d('IyBb6L+e6ZSBXSBb5peg5p2h5Lu2XSBb5L+d5oyB5byA5ZCvXQ=='))
        _ts = W * L * H
        _ls = W * L
        layer_size = _ls
        block_ranges = defaultdict(list)
        for (s, en, tid) in merged:
            block_ranges[tid].append((s, en))
        print(f"{_d('ICB1bmxlc3Mg5pS+572u5ZG95LukICg=')}{len(block_to_id)}{_d('IOenjeaWueWdlyk=')}")
        MAX_CMD_LEN = max_chars

        def _build_unless_cmd(block_name, rangelist):

            def _fmt(s, e):
                (sv, ev) = (s * speed, e * speed)
                return f"{scoreboard_name}{_d('PSE=')}{sv}" if sv == ev else f"{scoreboard_name}{_d('PSE=')}{sv}{_d('Li4=')}{ev}"
            conds = _d('LA==').join((_fmt(s, e) for (s, e) in rangelist))
            return f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSBhdCBAcyB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{conds}{_d('fV0gcnVuIHNldGJsb2NrIH4gfiB+IA==')}{block_name}"
        def _is_specific_sensitive(v):
            return _z12 is not None and _z12.contains_number(v)

        def _li_to_xyz(li):
            lz = li // (W * L)
            rem = li % (W * L)
            zz = rem // W
            xx = rem % W
            wy = sweep_ys[lz] if lz < len(sweep_ys) else (sweep_ys[0] if sweep_ys else startY) + lz
            return (xx, wy, zz)
        manual_cmds = []

        def _add_manual(block_name, xx, wy, zz):
            manual_cmds.append(f"{_d('c2V0YmxvY2sgfg==')}{xx + 1}{_d('IH4=')}{wy}{_d('IH4=')}{zz}{_d('IA==')}{block_name}")
        total_placement = 0
        sf_manual_total = 0
        _yc = 0
        for tid in sorted(id_to_block.keys()):
            _yc += 1
            if _yc % 4 == 0:
                await _pv_yield()
            block = id_to_block[tid]
            ranges = block_ranges.get(tid, [])
            if not ranges:
                continue
            batch = []
            for (s, en) in ranges:
                cur_start = None
                _li_n = 0
                for li in range(s, en + 1):
                    _li_n += 1
                    if _li_n % 1000 == 0:
                        await _pv_yield()
                    sv = li * speed
                    if _is_specific_sensitive(sv):
                        if cur_start is not None:
                            batch.append((cur_start, li - 1))
                            cur_start = None
                        (xx, wy, zz) = _li_to_xyz(li)
                        _add_manual(block, xx, wy, zz)
                        sf_manual_total += 1
                    elif cur_start is None:
                        cur_start = li
                if cur_start is not None:
                    batch.append((cur_start, en))
            if batch:
                cb = [batch[0]]
                for (bs, be) in batch[1:]:
                    if bs == cb[-1][1] + 1:
                        cb[-1] = (cb[-1][0], be)
                    else:
                        cb.append((bs, be))
                batch = cb
            temp = []
            for (bs, be) in batch:
                test = temp + [(bs, be)]
                cmd = _build_unless_cmd(block, test)
                if len(cmd) > MAX_CMD_LEN:
                    if temp:
                        _c(_build_unless_cmd(block, temp), f"{_d('5pS+572uIA==')}{block}")
                        total_placement += 1
                    temp = [(bs, be)]
                else:
                    temp.append((bs, be))
            if temp:
                _c(_build_unless_cmd(block, temp), f"{_d('5pS+572uIA==')}{block}")
                total_placement += 1
        print(f"{_d('ICDoh6rliqggdW5sZXNzIOaMh+S7pDog')}{total_placement}{_d('IOadoQ==')}")
        if sf_manual_total:
            print(f"{_d('W+aVj+aEn+ivjV0g')}{sf_manual_total}{_d('IOS4quWIhuWAvOWQq+aVj+aEn++8jOW3sui9rOS4uuaJi+WKqCBzZXRibG9jaw==')}")
        if manual_cmds:
            cmds.append('')
            cmds.append(f"{_d('IyA9PT09PSBb5omL5Yqo5omn6KGMXSDku6XkuIsg')}{len(manual_cmds)}{_d('IOS4quaWueWdl+WQq+aVj+aEn+WIhuWAvO+8jOivt+mAkOadoeaJi+WKqOaJp+ihjCA9PT09PQ==')}")
            cmds.append(_d('IyDnq5nlnKjnm5TnlLLmnrbotbflp4vkvY3nva7vvIzpgJDmnaHovpPlhaXku6XkuIsgc2V0YmxvY2sg5oyH5Luk'))
            for mc in manual_cmds:
                cmds.append(mc)
            cmds.append(f"{_d('IyA9PT09PSBb5omL5Yqo5omn6KGM57uT5p2fXSA9PT09PQ==')}")
        cmds.append('')
        _c(_d('ZXhlY3V0ZSBhcyBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSBhdCBAcyBydW4gdHAgQHMgfjEgfiB+'), _d('YiDlkJHlj7Pnp7vliqggMSDmoLw='))
        layer_size = W * L
        total_rows = H * L
        _b_triggers = [m * W * speed for m in range(1, total_rows) if m % L != 0]
        _b_conds = [f"{scoreboard_name}{_d('PSE=')}{t}" for t in _b_triggers]
        _layer_skips_str = _d('LA==').join((f"{scoreboard_name}{_d('PQ==')}{i * layer_size * speed}" for i in range(1, H)))
        MAX_CMD_LEN = max_chars
        _b_prefix = f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSB1bmxlc3MgZW50aXR5IEBz')}"
        if _layer_skips_str:
            _b_suffix = f"{_d('dW5sZXNzIGVudGl0eSBAc1tzY29yZXM9ew==')}{_layer_skips_str}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}"
        else:
            _b_suffix = f"{_d('YXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}"
        _batch = []
        for c in _b_conds:
            _test = _batch + [c]
            _full = f"{_b_prefix}{_d('W3Njb3Jlcz17')}{_d('LA==').join(_test)}{_d('fV0g')}{_b_suffix}"
            if len(_full) > MAX_CMD_LEN and _batch:
                _bc = _d('LA==').join(_batch)
                _c(f"{_b_prefix}{_d('W3Njb3Jlcz17')}{_bc}{_d('fV0g')}{_b_suffix}", _d('YiDooYzmnKvlm57nu5U='))
                _batch = [c]
            else:
                _batch.append(c)
        if _batch:
            _bc = _d('LA==').join(_batch)
            _c(f"{_b_prefix}{_d('W3Njb3Jlcz17')}{_bc}{_d('fV0g')}{_b_suffix}", _d('YiDooYzmnKvlm57nu5U='))
        layer_size = W * L
        _h_conds = [f"{scoreboard_name}{_d('PSE=')}{i * layer_size * speed}" for i in range(1, H)]
        _h_combined = _d('LA==').join(_h_conds)

        def _append_h_tp(cs):
            _c(f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{cs}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4gfg==')}{y_dir}{_d('IH4=')}", _d('aCDlsYLmjqjov5s='))
            _c(f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{cs}{_d('fV0gYXQgQHMgcnVuIHRwIEBlW3RhZz1iLHR5cGU9YXJtb3Jfc3RhbmRdIH4gfiB+')}", _d('aCDmi4nlm54gYg=='))
        _ht = f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_h_combined}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4gfg==')}{y_dir}{_d('IH4=')}"
        if len(_ht) > 13000:
            _batch_cs = []
            for c in _h_conds:
                _test = _batch_cs + [c]
                _t = f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_d('LA==').join(_test)}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4gfg==')}{y_dir}{_d('IH4=')}"
                if len(_t) > 13000:
                    _append_h_tp(_d('LA==').join(_batch_cs))
                    _batch_cs = [c]
                else:
                    _batch_cs.append(c)
            if _batch_cs:
                _append_h_tp(_d('LA==').join(_batch_cs))
        else:
            _append_h_tp(_h_combined)
        _c(f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSBhdCBAcyBydW4gdHAgQHMgfiB+IH4=')}", _d('aCDph43lpI0gdHAg5Yiw6Ieq5bexKOmUgeWumuWOn+S9jSk='))
        cmds.append('')
        if standalone_manual:
            total = sum((len(v) for v in standalone_manual.values()))
            cmds.append('')
            cmds.append(_d('IyA9PT09PT09PT09IOaJi+WKqOaJp+ihjOivtOaYju+8iOaVj+aEn+ivje+8iSA9PT09PT09PT09'))
            cmds.append(f"{_d('IyDku6XkuIsg')}{total}{_d('IOS4quaWueWdl+WMheWQq+aVj+aEn+aVsOWAvOWIhuaVsO+8jOW3suS7juiHquWKqOW+queOr+S4reenu+mZpOOAgg==')}")
            cmds.append(_d('IyDor7flnKjmlL7nva7nm5TnlLLmnrbnmoTkvY3nva7vvIzmjInpobrluo/pgJDmnaHmiafooYzku6XkuIvmjIfku6TvvJo='))
            cmds.append('')
            for block in sorted(standalone_manual.keys()):
                for (xx, yy, zz) in standalone_manual[block]:
                    cmds.append(f"{_d('c2V0YmxvY2sgfg==')}{xx}{_d('IH4=')}{yy}{_d('IH4=')}{zz}{_d('IA==')}{block}")
            cmds.append('')
            cmds.append(_d('IyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0='))
    else:
        cmds.append(f"{_d('IyDliJvlu7og')}{scoreboard_name}{_d('IOiuoeWIhuadvw==')}")
        cmds.append(f"{_d('c2NvcmVib2FyZCBvYmplY3RpdmVzIGFkZCA=')}{scoreboard_name}{_d('IGR1bW15')}")
        cmds.append(f"{_d('IyDlj6zllKQg')}{armorstand_name}{_d('IOeblOeUsuaetg==')}")
        cmds.append(f"{_d('c3VtbW9uIGFybW9yX3N0YW5kICI=')}{armorstand_name}{_d('IiB+IH4gfg==')}")
        cmds.append(f"{_d('IyDkvKDpgIEg')}{armorstand_name}{_d('IOWIsOi1t+WniyB5PQ==')}{startY}")
        cmds.append(f"{_d('dHAgQGVbbmFtZT0=')}{armorstand_name}{_d('XSB+IH4=')}{startY}{_d('IH4=')}")
        cmds.append(f"{_d('IyA=')}{armorstand_name}{_d('IA==')}{scoreboard_name}{_d('IOW9kumbtg==')}")
        cmds.append(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSA=')}{scoreboard_name}{_d('IDA=')}")
        cmds.append('')
        ys = sorted(set((e[_d('eQ==')] for e in compressed_entries)))
        if reverse:
            ys = list(reversed(ys))
        H = len(ys)
        grid_size = W * L
        _max_dr = H * grid_size * speed
        layer_grids = {}
        for y in ys:
            layer_grids[y] = [None] * grid_size
        for e in compressed_entries:
            y = e[_d('eQ==')]
            if y not in layer_grids:
                continue
            block = e[_d('YmxvY2s=')]
            if e[_d('dHlwZQ==')] in (_d('ZmlsbF8yZA=='), _d('ZmlsbA==')):
                for z in range(e[_d('ejE=')], e[_d('ejI=')] + 1):
                    for x in range(e[_d('eDE=')], e[_d('eDI=')] + 1):
                        idx = z * W + x
                        if 0 <= idx < grid_size:
                            layer_grids[y][idx] = block
            else:
                idx = e[_d('eg==')] * W + e[_d('eA==')]
                if 0 <= idx < grid_size:
                    layer_grids[y][idx] = block
        block_to_drs = defaultdict(list)
        for (li, y) in enumerate(ys):
            grid = layer_grids[y]
            for (pi, block) in enumerate(grid):
                if block is not None:
                    dr = (li * grid_size + pi) * speed
                    block_to_drs[block].append(dr)
        total_positions = sum((len(v) for v in block_to_drs.values()))
        print(f"{_d('ICDlsZXlvIA6IA==')}{total_positions}{_d('IOS4quS9jee9riDihpIg5ZCI5bm2OiA=')}{len(block_to_drs)}{_d('IOenjeaWueWdlywg5Y6L57yp546HIA==')}{(1 - len(block_to_drs) / max(total_positions, 1)) * 100:.1f}{_d('JQ==')}")
        def _is_sensitive_score(v):
            return _z12 is not None and _z12.contains_number(v)
        sf_manual_total = 0
        standalone_manual = defaultdict(list)
        _yc = 0
        for (block, drs) in block_to_drs.items():
            _yc += 1
            if _yc % 4 == 0:
                await _pv_yield()
            drs.sort()
            clean_drs = []
            _dn = 0
            for d in drs:
                _dn += 1
                if _dn % 1000 == 0:
                    await _pv_yield()
                if _is_sensitive_score(d):
                    pi = d // speed % grid_size
                    ly = d // (grid_size * speed)
                    xx = pi % W
                    zz = pi // W
                    wy = ys[ly] if ly < len(ys) else ys[-1] if ys else 0
                    standalone_manual[block].append((xx, wy, zz))
                    sf_manual_total += 1
                else:
                    clean_drs.append(d)
            if not clean_drs:
                continue
            ranges = []
            for d in clean_drs:
                if ranges and ranges[-1][1] + speed == d:
                    ranges[-1] = (ranges[-1][0], d)
                else:
                    ranges.append((d, d))
            batch_ranges = []
            for (s, e) in ranges:
                batch_ranges.append((s, e))
                _conds = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" if x == y else f"{scoreboard_name}{_d('PSE=')}{x}{_d('Li4=')}{y}" for (x, y) in batch_ranges))
                _test = f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSBhdCBAcyB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_conds}{_d('fV0gcnVuIHNldGJsb2NrIH4gfiB+IA==')}{block}"
                if len(_test) >= max_chars:
                    batch_ranges.pop()
                    if batch_ranges:
                        _c = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" if x == y else f"{scoreboard_name}{_d('PSE=')}{x}{_d('Li4=')}{y}" for (x, y) in batch_ranges))
                        cmds.append(f"{_d('IyDmlL7nva4g')}{block}")
                        cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSBhdCBAcyB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_c}{_d('fV0gcnVuIHNldGJsb2NrIH4gfiB+IA==')}{block}")
                    batch_ranges = [(s, e)]
            if batch_ranges:
                _c = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" if x == y else f"{scoreboard_name}{_d('PSE=')}{x}{_d('Li4=')}{y}" for (x, y) in batch_ranges))
                cmds.append(f"{_d('IyDmlL7nva4g')}{block}")
                cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSBhdCBAcyB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_c}{_d('fV0gcnVuIHNldGJsb2NrIH4gfiB+IA==')}{block}")
        if sf_manual_total:
            print(f"{_d('W+aVj+aEn+ivjV0g')}{sf_manual_total}{_d('IOS4quWIhuWAvOW3sui9rOS4uuaJi+WKqCBzZXRibG9jaw==')}")
        if standalone_manual:
            cmds.append('')
            cmds.append(_d('IyA9PT09PT09PT09IOaJi+WKqOaJp+ihjOivtOaYju+8iOaVj+aEn+ivje+8iSA9PT09PT09PT09'))
            cmds.append(f"{_d('IyDku6XkuIsg')}{sf_manual_total}{_d('IOS4quaWueWdl+WMheWQq+aVj+aEn+aVsOWAvOWIhuaVsO+8jOW3suS7juiHquWKqOW+queOr+S4reenu+mZpOOAgg==')}")
            cmds.append(_d('IyDor7flnKjmlL7nva7nm5TnlLLmnrbnmoTkvY3nva7vvIzmjInpobrluo/pgJDmnaHmiafooYzku6XkuIvmjIfku6TvvJo='))
            cmds.append('')
            for block in sorted(standalone_manual.keys()):
                for (xx, wy, zz) in standalone_manual[block]:
                    cmds.append(f"{_d('c2V0YmxvY2sgfg==')}{xx}{_d('IH4=')}{wy}{_d('IH4=')}{zz}{_d('IA==')}{block}")
            cmds.append('')
            cmds.append(_d('IyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0='))
        cmds.append('')
        cmds.append(f"{_d('IyA=')}{armorstand_name}{_d('IA==')}{scoreboard_name}{_d('IOWKoCA=')}{speed}")
        cmds.append(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIGFkZCBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSA=')}{scoreboard_name}{_d('IA==')}{speed}")
        cmds.append(f"{_d('IyA=')}{armorstand_name}{_d('IOayvyBYIOWJjei/myAxIOagvA==')}")
        cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSBhdCBAcyBydW4gdHAgQHMgfjEgfiB+')}")
        cmds.append('')
        row_triggers = []
        for li in range(H):
            for m in range(1, L):
                dr = (li * grid_size + m * W) * speed
                row_triggers.append(dr)
        if row_triggers:
            _r_conds = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{t}" for t in row_triggers))
            _r_full = f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_r_conds}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}"
            if len(_r_full) < max_chars:
                cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_r_conds}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}")
            else:
                _batch = []
                for t in row_triggers:
                    _batch.append(t)
                    _test = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                    if len(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_test}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}") >= max_chars:
                        _batch.pop()
                        if _batch:
                            _bc = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                            cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_bc}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}")
                        _batch = [t]
                if _batch:
                    _bc = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                    cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_bc}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4gfjE=')}")
        if H > 1:
            _z_ofs = 1 - L if not tilted else -L
            trans_by_dy = []
            cur = [(0, (0 + 1) * grid_size * speed)]
            for i in range(1, H - 1):
                if ys[i + 1] - ys[i] == ys[cur[0][0] + 1] - ys[cur[0][0]]:
                    cur.append((i, (i + 1) * grid_size * speed))
                else:
                    trans_by_dy.append(cur)
                    cur = [(i, (i + 1) * grid_size * speed)]
            trans_by_dy.append(cur)
            for group in trans_by_dy:
                dy = ys[group[0][0] + 1] - ys[group[0][0]]
                drs = [d for (_, d) in group]
                if len(drs) == 1:
                    cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('LHNjb3Jlcz17')}{scoreboard_name}{_d('PQ==')}{drs[0]}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4=')}{dy}{_d('IH4=')}{_z_ofs}")
                else:
                    _conds = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{d}" for d in drs))
                    _full = f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_conds}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4=')}{dy}{_d('IH4=')}{_z_ofs}"
                    if len(_full) < max_chars:
                        cmds.append(_full)
                    else:
                        _batch = []
                        for d in drs:
                            _batch.append(d)
                            _test = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                            if len(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_test}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4=')}{dy}{_d('IH4=')}{_z_ofs}") >= max_chars:
                                _batch.pop()
                                if _batch:
                                    _bc = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                                    cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_bc}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4=')}{dy}{_d('IH4=')}{_z_ofs}")
                                _batch = [d]
                        if _batch:
                            _bc = _d('LA==').join((f"{scoreboard_name}{_d('PSE=')}{x}" for x in _batch))
                            cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSB1bmxlc3MgZW50aXR5IEBzW3Njb3Jlcz17')}{_bc}{_d('fV0gYXQgQHMgcnVuIHRwIEBzIH4t')}{W}{_d('IH4=')}{dy}{_d('IH4=')}{_z_ofs}")
        if ys:
            last_layer_end = H * grid_size * speed
            cmds.append(f"{_d('IyAtLS0g5pyA57uI5bGCIGVuZEA=')}{last_layer_end}{_d('IC0tLQ==')}")
            cmds.append(f"{_d('ZXhlY3V0ZSBhcyBAZVtuYW1lPQ==')}{armorstand_name}{_d('LHNjb3Jlcz17')}{scoreboard_name}{_d('PQ==')}{last_layer_end}{_d('fV0gYXQgQHMgcnVuIHRpdGxlcmF3IEBhIGFjdGlvbmJhciB7InJhd3RleHQiOlt7InRleHQiOiLmlofku7Yg')}{file_name}{_d('IOWKoOi9veWujOaIkCJ9XX0=')}")
        cmds.append(f"{_d('dGl0bGVyYXcgQGEgYWN0aW9uYmFyIHsicmF3dGV4dCI6W3sic2NvcmUiOnsibmFtZSI6IkBlW25hbWU9')}{armorstand_name}{_d('LGM9MV0iLCJvYmplY3RpdmUiOiI=')}{scoreboard_name}{_d('In19LHsidGV4dCI6Ii8=')}{_max_dr}{_d('In1dfQ==')}")
        cmds.append('')
    if use_unless:
        _c(f"{_d('dGl0bGVyYXcgQGEgYWN0aW9uYmFyIHsicmF3dGV4dCI6W3sidGV4dCI6Ij4gIn0seyJzY29yZSI6eyJuYW1lIjoiQGVbdGFnPWIsdHlwZT1hcm1vcl9zdGFuZCxjPTFdIiwib2JqZWN0aXZlIjoi')}{scoreboard_name}{_d('In19LHsidGV4dCI6IiAvIA==')}{_ts}{_d('In1dfQ==')}", _d('5pi+56S66L+b5bqm5p2h'))
        _score_cond = f"{_d('ew==')}{scoreboard_name}{_d('PQ==')}{_ts}{_d('Li59')}"
        _c(f"{_d('ZXhlY3V0ZSBhcyBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kLHNjb3Jlcz0=')}{_score_cond}{_d('XSBhdCBAcyBydW4gdGl0bGVyYXcgQGEgYWN0aW9uYmFyIHsicmF3dGV4dCI6W3sidGV4dCI6IuaWh+S7tiA=')}{file_name}{_d('IOWKoOi9veWujOaIkCJ9XX0=')}", _d('5Yqg6L295a6M5oiQ5o+Q56S6'))
    cmds.append('')
    if use_unless:
        cmds.append(_d('IyDph43nva4o5omL5YqoKQ=='))
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IDA=')}", _d('aCDorqHmlbDlvZLpm7Y='))
        _c(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXSA=')}{scoreboard_name}{_d('IDA=')}", _d('YiDorqHmlbDlvZLpm7Y='))
        _c(f"{_d('dHAgQGVbdGFnPWgsdHlwZT1hcm1vcl9zdGFuZF0gfiB+')}{startY}{_d('IH4=')}", f"{_d('5Lyg6YCBIGgg5ZueIHk9')}{startY}")
        _c(f"{_d('dHAgQGVbdGFnPWIsdHlwZT1hcm1vcl9zdGFuZF0gfiB+')}{startY}{_d('IH4=')}", f"{_d('5Lyg6YCBIGIg5ZueIHk9')}{startY}")
        _c(_d('a2lsbCBAZVt0YWc9aCx0eXBlPWFybW9yX3N0YW5kXQ=='), _d('56e76ZmkIGg='))
        _c(_d('a2lsbCBAZVt0YWc9Yix0eXBlPWFybW9yX3N0YW5kXQ=='), _d('56e76ZmkIGI='))
    else:
        cmds.append(f"{_d('IyA=')}{armorstand_name}{_d('IA==')}{scoreboard_name}{_d('IOW9kumbtg==')}")
        cmds.append(f"{_d('c2NvcmVib2FyZCBwbGF5ZXJzIHNldCBAZVtuYW1lPQ==')}{armorstand_name}{_d('XSA=')}{scoreboard_name}{_d('IDA=')}")
        cmds.append(f"{_d('IyA=')}{armorstand_name}{_d('IOS8oOmAgeWbniB5PQ==')}{startY}")
        cmds.append(f"{_d('dHAgQGVbbmFtZT0=')}{armorstand_name}{_d('XSB+IH4=')}{startY}{_d('IH4=')}")
        cmds.append(f"{_d('IyDnp7vpmaQg')}{armorstand_name}{_d('IOeblOeUsuaetg==')}")
        cmds.append(f"{_d('a2lsbCBAZVtuYW1lPQ==')}{armorstand_name}{_d('XQ==')}")
    cmds.append('')
    if h_tag != _d('aA==') or b_tag != _d('Yg=='):
        cmds = [c.replace(_d('dGFnPWgs'), f"{_d('dGFnPQ==')}{h_tag}{_d('LA==')}").replace(_d('dGFnPWIs'), f"{_d('dGFnPQ==')}{b_tag}{_d('LA==')}").replace(_d('dGFnPSFiXQ=='), f"{_d('dGFnPSE=')}{b_tag}{_d('XQ==')}").replace(_d('YWRkIGg='), f"{_d('YWRkIA==')}{h_tag}").replace(_d('YWRkIGI='), f"{_d('YWRkIA==')}{b_tag}") for c in cmds]
    return cmds
import json
from pathlib import Path

async def _z07(file_bytes, file_name):
    _d('Q29udmVydCBzY2hlbWF0aWMgZmlsZSBieXRlcyB0byBjb21tYW5kcy4gUmV0dXJucyBkaWN0IHdpdGggY29tbWFuZHMsIGxvZywgc3RhdHMu')
    import io, sys, os
    log_buf = io.StringIO()
    old_stdout = sys.stdout
    sys.stdout = log_buf
    try:
        ext = Path(file_name).suffix.lower()
        (blocks, width, height, length) = parse_building(file_name)
        if not blocks:
            return {_d('ZXJyb3I='): _d('Tm8gYmxvY2tzIGZvdW5k')}
        compressed = compress_blocks(blocks, width, length)
        cmds = await generate_commands_typed(compressed, Path(file_name).stem, width, length, use_unless=True, scoreboard_name=_d('ZHI='), speed=1, h_tag=_d('aA=='), b_tag=_d('Yg=='), max_chars=10000)
        if not cmds:
            return {_d('ZXJyb3I='): _d('Tm8gY29tbWFuZHMgZ2VuZXJhdGVk')}
        return {_d('Y29tbWFuZHM='): _d('Cg==').join(cmds), _d('bG9n'): log_buf.getvalue(), _d('YmxvY2tz'): len(blocks), _d('Y29tcHJlc3NlZA=='): len(compressed), _d('dG90YWxfY21kcw=='): len(cmds)}
    except Exception as e:
        import traceback
        return {_d('ZXJyb3I='): str(e), _d('dHJhY2U='): traceback.format_exc()}
    finally:
        sys.stdout = old_stdout
_z18 = _d('YmxvY2sv')

def _texture_name(bid):
    _d('R2VuZXJhdG9yIHlpZWxkaW5nIGNhbmRpZGF0ZSB0ZXh0dXJlIGZpbGUgbmFtZXMgZm9yIGEgYmxvY2sgSUQgKG1vc3QgbGlrZWx5IGZpcnN0KS4=')
    import re
    name = bid.split(_d('Og=='))[-1] if _d('Og==') in bid else bid
    name = re.sub(_d('XFsuKj9cXQ=='), '', name)
    _pr = name.rsplit(_d('IA=='), 1)
    if len(_pr) == 2 and _pr[1].isdigit():
        name = _pr[0]
    overrides = {_d('Z3Jhc3NfYmxvY2s='): _d('Z3Jhc3NfYmxvY2tfdG9w'), _d('ZmFybWxhbmQ='): _d('ZmFybWxhbmRfbW9pc3Q='), _d('cmVkc3RvbmVfd2lyZQ=='): _d('cmVkc3RvbmVfZHVzdF9saW5lMA=='), _d('ZnVybmFjZQ=='): _d('ZnVybmFjZV9mcm9udA=='), _d('bGl0X2Z1cm5hY2U='): _d('ZnVybmFjZV9mcm9udF9vbg=='), _d('Z2xhc3NfcGFuZQ=='): _d('Z2xhc3M='), _d('d29vZGVuX2Rvb3I='): _d('b2FrX2Rvb3JfYm90dG9t'), _d('dGFsbGdyYXNz'): _d('Z3Jhc3M='), _d('dGFsbF9ncmFzcw=='): _d('dGFsbF9ncmFzc190b3A='), _d('cmVkX2Zsb3dlcg=='): _d('Z3Jhc3M='), _d('Y2F1bGRyb24='): _d('Y2F1bGRyb25fc2lkZQ=='), _d('bGV2ZXI='): _d('bGV2ZXI='), _d('dG9yY2g='): _d('dG9yY2g='), _d('d2FsbF90b3JjaA=='): _d('dG9yY2g='), _d('c291bF93YWxsX3RvcmNo'): _d('c291bF90b3JjaA=='), _d('cmVkc3RvbmVfd2FsbF90b3JjaA=='): _d('cmVkc3RvbmVfdG9yY2g='), _d('dW5saXRfcmVkc3RvbmVfdG9yY2g='): _d('cmVkc3RvbmVfdG9yY2hfb2Zm'), _d('d2F0ZXI='): _d('d2F0ZXJfc3RpbGw='), _d('b2FrX2xvZw=='): _d('b2FrX2xvZw=='), _d('b2FrX3NsYWI='): _d('b2FrX3BsYW5rcw=='), _d('c2FuZHN0b25lX3NsYWI='): _d('c2FuZHN0b25lX2JvdHRvbQ=='), _d('c3RvbmVfc2xhYg=='): _d('Y29iYmxlc3RvbmU='), _d('d29vZGVuX3NsYWI='): _d('b2FrX3BsYW5rcw=='), _d('b2FrX3N0YWlycw=='): _d('b2FrX3BsYW5rcw=='), _d('dHJhcGRvb3I='): _d('b2FrX3RyYXBkb29y'), _d('YnJvd25fd29vbA=='): _d('YnJvd25fd29vbA=='), _d('Z3JlZW5fd29vbA=='): _d('Z3JlZW5fd29vbA=='), _d('d2hpdGVfd29vbA=='): _d('d2hpdGVfd29vbA=='), _d('Y2hpc2VsZWRfcXVhcnR6'): _d('Y2hpc2VsZWRfcXVhcnR6X2Jsb2Nr'), _d('bWVsb24='): _d('bWVsb25fc2lkZQ=='), _d('ZnJvZ2xpZ2h0'): _d('b2NocmVfZnJvZ2xpZ2h0'), _d('bWFnbWFfYmxvY2s='): _d('bWFnbWE='), _d('c25vd19ibG9jaw=='): _d('c25vdw=='), _d('bGl0X3JlZHN0b25lX2xhbXA='): _d('cmVkc3RvbmVfbGFtcF9vbg=='), _d('cG93ZXJlZF9yZXBlYXRlcg=='): _d('cmVwZWF0ZXJfb24=')}
    name = overrides.get(name, name)
    yield (name + _d('LnBuZw=='))
    for suf in (_d('X3RvcA=='), _d('X3NpZGU='), _d('X2JvdHRvbQ=='), _d('X2Zyb250'), _d('X3NpZGVz'), _d('X2VuZA==')):
        if not name.endswith(suf):
            yield (name + suf + _d('LnBuZw=='))
    m = re.match(_d('XiguKylfc2xhYiQ='), name)
    if m:
        b = m.group(1)
        for c in (b, name + _d('X3RvcA=='), b + _d('X3RvcA=='), b + _d('X3NsYWJfdG9w'), b + _d('X3BsYW5rcw=='), b + _d('cw=='), b.replace(_d('Xw=='), '')):
            yield (c + _d('LnBuZw=='))
    m = re.match(_d('XiguKylfc3RhaXJzJA=='), name)
    if m:
        b = m.group(1)
        for c in (b, b + _d('X3RvcA=='), b + _d('X3BsYW5rcw=='), name + _d('X3RvcA=='), b + _d('cw=='), b.replace(_d('Xw=='), '')):
            yield (c + _d('LnBuZw=='))
    m = re.match(_d('XiguKylfd2FsbCQ='), name)
    if m:
        b = m.group(1)
        for c in (b, b + _d('cw=='), b.replace(_d('Xw=='), '')):
            yield (c + _d('LnBuZw=='))
    for sfx in (_d('X2ZlbmNlX2dhdGU='), _d('X2ZlbmNl')):
        if name.endswith(sfx):
            b = name[:-len(sfx)]
            for c in (name, b + _d('X3BsYW5rcw=='), b, _d('YmFtYm9v') + sfx):
                yield (c + _d('LnBuZw=='))
    m = re.match(_d('XiguKylfcGFuZSQ='), name)
    if m:
        b = m.group(1)
        for c in (name + _d('X3RvcA=='), name, b, b + _d('X2dsYXNz')):
            yield (c + _d('LnBuZw=='))
    if name.endswith(_d('X2Rvb3I=')):
        b = name[:-5]
        for c in (name + _d('X2JvdHRvbQ=='), name + _d('X3RvcA=='), b, b + _d('X2Rvb3JfYm90dG9t'), b + _d('X2Rvb3I=')):
            yield (c + _d('LnBuZw=='))
    if name.endswith(_d('X3RyYXBkb29y')):
        b = name[:-9]
        for c in (name, name + _d('X2JvdHRvbQ=='), b, b + _d('X3RyYXBkb29y')):
            yield (c + _d('LnBuZw=='))
    if name.endswith(_d('X2NhcnBldA==')):
        b = name[:-7]
        for c in (name, b + _d('X3dvb2w='), b):
            yield (c + _d('LnBuZw=='))
    if name.endswith(_d('X3NpZ24=')):
        b = re.sub(_d('Xyh3YWxsfGhhbmdpbmcpP19zaWduJA=='), '', name)
        for c in (name, b + _d('X3BsYW5rcw=='), _d('b2FrX3BsYW5rcw==')):
            yield (c + _d('LnBuZw=='))
    for sfx in (_d('X2J1dHRvbg=='), _d('X3ByZXNzdXJlX3BsYXRl'), _d('X3BsYXRl')):
        if name.endswith(sfx):
            b = name[:-len(sfx)]
            for c in (name, b, b + _d('X3BsYW5rcw==')):
                yield (c + _d('LnBuZw=='))
    _plants = {_d('ZGVhZF9idXNo'), _d('ZmVybg=='), _d('Z3Jhc3M='), _d('dGFsbF9ncmFzcw=='), _d('c2VhZ3Jhc3M='), _d('a2VscA=='), _d('a2VscF9wbGFudA=='), _d('c3VnYXJfY2FuZQ=='), _d('YmFtYm9v'), _d('Y2FjdHVz'), _d('Y2hvcnVzX3BsYW50'), _d('Y2hvcnVzX2Zsb3dlcg=='), _d('dmluZXM='), _d('dHdpc3RpbmdfdmluZXM='), _d('d2VlcGluZ192aW5lcw=='), _d('bmV0aGVyX3Nwcm91dHM='), _d('ZG91YmxlX3BsYW50'), _d('dGFsbGdyYXNz'), _d('cmVkX2Zsb3dlcg==')}
    if name.endswith(_d('X3NhcGxpbmc=')) or name.endswith(_d('X2Zsb3dlcg==')) or name.endswith(_d('X211c2hyb29t')) or (name in _plants):
        b = re.sub(_d('XyhzYXBsaW5nfGZsb3dlcnxtdXNocm9vbSkk'), '', name)
        for c in (name, b, _d('Z3Jhc3M=')):
            yield (c + _d('LnBuZw=='))
    if name.endswith(_d('X2Nyb3A=')) or name in (_d('Y2Fycm90cw=='), _d('cG90YXRvZXM='), _d('d2hlYXQ='), _d('YmVldHJvb3Rz'), _d('bmV0aGVyX3dhcnQ='), _d('c3dlZXRfYmVycnlfYnVzaA==')):
        b = name.replace(_d('X2Nyb3A='), '')
        for c in (name, b, _d('d2hlYXQ=')):
            yield (c + _d('LnBuZw=='))
    for (kw, candidates) in [(_d('Y2hlc3Q='), (name, _d('Y2hlc3Rfc2lkZQ=='), _d('Y2hlc3RfZnJvbnQ='), _d('Y2hlc3Q='))), (_d('YmFycmVs'), (name, _d('YmFycmVsX3NpZGU='), _d('YmFycmVsX2Zyb250'), _d('YmFycmVs'))), (_d('aG9wcGVy'), (name, _d('aG9wcGVyX3NpZGU='), _d('aG9wcGVy'), _d('aG9wcGVyX2Zyb250'))), (_d('Y2FrZQ=='), (name, _d('Y2FrZV9zaWRl'), _d('Y2FrZV90b3A='), _d('Y2FrZQ=='))), (_d('bGFudGVybg=='), (name, _d('bGFudGVybg=='), _d('dG9yY2g='))), (_d('cXVhcnR6'), (name, _d('cXVhcnR6X2Jsb2NrX3NpZGU='), _d('cXVhcnR6X2Jsb2NrX3RvcA=='), _d('cXVhcnR6X2Jsb2Nr'))), (_d('bGVjdGVybg=='), (name + _d('X2Zyb250'), name + _d('X3RvcA=='), name + _d('X3NpZGVz'), name)), (_d('Y29tcG9zdGVy'), (name, _d('Y29tcG9zdGVyX3NpZGU='), _d('Y29tcG9zdGVyX3RvcA=='))), (_d('c3RvbmVjdXR0ZXI='), (name, _d('c3RvbmVjdXR0ZXJfc2lkZQ=='), _d('c3RvbmVjdXR0ZXJfdG9w'))), (_d('c2NhZmZvbGRpbmc='), (name, _d('c2NhZmZvbGRpbmdfc2lkZQ=='), _d('c2NhZmZvbGRpbmdfdG9w'))), (_d('Z3JpbmRzdG9uZQ=='), (name, _d('Z3JpbmRzdG9uZV9zaWRl')))]:
        if kw in name:
            for c in candidates:
                yield (c + _d('LnBuZw=='))
    yield (name + _d('LnBuZw=='))

def _z04(bid):
    _d('IFtmYWNpbmc9ZWFzdCxoYWxmPWJvdHRvbV0gLT4geydmYWNpbmcnOidlYXN0JywnaGFsZic6J2JvdHRvbSd9')
    m = __import__(_d('cmU=')).search(_d('XFsoLio/KVxdJA=='), bid)
    if not m:
        return {}
    st = {}
    for p in m.group(1).split(_d('LA==')):
        if _d('PQ==') in p:
            (k, v) = p.split(_d('PQ=='), 1)
            st[k.strip()] = v.strip()
    return st

def _z23(bid):
    _d('UmV0dXJuIHN1Yi1ib3ggbGlzdCBbKHgxLHkxLHoxLHgyLHkyLHoyKS4uLl0gaW4gKDAsMSkgcmVsYXRpdmUgdG8gYmxvY2sgcG9zIChtYXRjaGluZyBqei5weSk=')
    n = bid.split(_d('Og=='))[-1] if _d('Og==') in bid else bid
    st = _z04(bid)
    if _d('Ww==') in n:
        n = n[:n.index(_d('Ww=='))]
    _pr = n.rsplit(_d('IA=='), 1)
    if len(_pr) == 2 and _pr[1].isdigit():
        n = _pr[0]
        st[_d('X2RhdGE=')] = int(_pr[1])
    if n.endswith(_d('X3NsYWI=')) and _d('ZG91Ymxl') not in n:
        if st.get(_d('aGFsZg==')) == _d('dG9w') or st.get(_d('dHlwZQ==')) == _d('dG9w') or (st.get(_d('X2RhdGE='), 0) & 8):
            return [(0, 0.5, 0, 1, 1, 1)]
        return [(0, 0, 0, 1, 0.5, 1)]
    if n.endswith(_d('X3N0YWlycw==')):
        facing = st.get(_d('ZmFjaW5n'), _d('ZWFzdA=='))
        half = st.get(_d('aGFsZg=='), _d('Ym90dG9t'))
        _data = st.get(_d('X2RhdGE='))
        if _data is not None:
            if _data & 4:
                half = _d('dG9w')
            facing = (_d('d2VzdA=='), _d('bm9ydGg='), _d('ZWFzdA=='), _d('c291dGg='))[_data & 3]
        if half == _d('dG9w'):
            slab = [(0, 0.5, 0, 1, 1, 1)]
            if facing == _d('bm9ydGg='):
                step = (0, 0, 0, 1, 0.5, 0.5)
            elif facing == _d('c291dGg='):
                step = (0, 0, 0.5, 1, 0.5, 1)
            elif facing == _d('d2VzdA=='):
                step = (0, 0, 0, 0.5, 0.5, 1)
            else:
                step = (0.5, 0, 0, 1, 0.5, 1)
            return [slab[0], step]
        else:
            slab = [(0, 0, 0, 1, 0.5, 1)]
            if facing == _d('bm9ydGg='):
                step = (0, 0.5, 0, 1, 1, 0.5)
            elif facing == _d('c291dGg='):
                step = (0, 0.5, 0.5, 1, 1, 1)
            elif facing == _d('d2VzdA=='):
                step = (0, 0.5, 0, 0.5, 1, 1)
            else:
                step = (0.5, 0.5, 0, 1, 1, 1)
            return [slab[0], step]
    if n.endswith(_d('X3dhbGw=')) or n == _d('Y29iYmxlc3RvbmVfd2FsbA=='):
        return [(0.25, 0, 0.25, 0.75, 1, 0.75)]
    if n.endswith(_d('X2ZlbmNl')) and (not n.endswith(_d('X2ZlbmNlX2dhdGU='))):
        return [(0.375, 0, 0.375, 0.625, 1, 0.625), (0.375, 0.375, 0, 0.625, 0.625, 1)]
    if n.endswith(_d('X2ZlbmNlX2dhdGU=')):
        facing = st.get(_d('ZmFjaW5n'), _d('bm9ydGg='))
        if facing in (_d('ZWFzdA=='), _d('d2VzdA==')):
            return [(0.4375, 0.375, 0, 0.5625, 0.625, 1)]
        return [(0, 0.375, 0.4375, 1, 0.625, 0.5625)]
    if n.endswith(_d('X3NpZ24=')) or n.endswith(_d('X3dhbGxfc2lnbg==')) or n.endswith(_d('X2hhbmdpbmdfc2lnbg==')):
        return [(0.4375, 0.25, 0.4375, 0.5625, 0.875, 0.5625)]
    if _d('dHJhcGRvb3I=') in n:
        half = st.get(_d('aGFsZg=='), _d('Ym90dG9t'))
        _data = st.get(_d('X2RhdGE='))
        if _data is not None and (_data & 4):
            half = _d('dG9w')
        if half == _d('dG9w'):
            return [(0, 0.8125, 0, 1, 1, 1)]
        return [(0, 0, 0, 1, 0.1875, 1)]
    if _d('bGFudGVybg==') in n or _d('dG9yY2g=') in n:
        return [(0.3125, 0.25, 0.3125, 0.6875, 0.75, 0.6875)]
    if _d('Y2hlc3Q=') in n or _d('YmFycmVs') in n or _d('aG9wcGVy') in n:
        return [(0.0625, 0, 0.0625, 0.9375, 0.875, 0.9375)]
    if n.endswith(_d('X3BhbmU=')) or n.endswith(_d('X2dsYXNzX3BhbmU=')) or n.endswith(_d('X2JhcnM=')) or (n == _d('aXJvbl9iYXJz')):
        return [(0.4375, 0, 0, 0.5625, 1, 1)]
    if n in (_d('ZW5kX3JvZA=='), _d('bGlnaHRuaW5nX3JvZA==')):
        return [(0.4375, 0, 0.4375, 0.5625, 1, 0.5625)]
    if n.endswith(_d('X2Rvb3I=')) and _d('dHJhcGRvb3I=') not in n:
        facing = st.get(_d('ZmFjaW5n'), _d('bm9ydGg='))
        _data = st.get(_d('X2RhdGE='))
        if _data is not None:
            facing = (_d('d2VzdA=='), _d('bm9ydGg='), _d('ZWFzdA=='), _d('c291dGg='))[_data & 3]
        if facing == _d('bm9ydGg='):
            return [(0, 0, 0, 1, 1, 0.1875)]
        elif facing == _d('c291dGg='):
            return [(0, 0, 0.8125, 1, 1, 1)]
        elif facing == _d('d2VzdA=='):
            return [(0, 0, 0, 0.1875, 1, 1)]
        else:
            return [(0.8125, 0, 0, 1, 1, 1)]
    if n.endswith(_d('X2J1dHRvbg==')) or n.endswith(_d('X3ByZXNzdXJlX3BsYXRl')) or n.endswith(_d('X3BsYXRl')):
        facing = st.get(_d('ZmFjaW5n'), _d('dXA='))
        if facing == _d('dXA='):
            return [(0.3125, 0, 0.3125, 0.6875, 0.0625, 0.6875)]
        if facing == _d('ZG93bg=='):
            return [(0.3125, 0.9375, 0.3125, 0.6875, 1, 0.6875)]
        if facing == _d('bm9ydGg='):
            return [(0.3125, 0.3125, 0, 0.6875, 0.6875, 0.125)]
        elif facing == _d('c291dGg='):
            return [(0.3125, 0.3125, 0.875, 0.6875, 0.6875, 1)]
        elif facing == _d('d2VzdA=='):
            return [(0, 0.3125, 0.3125, 0.125, 0.6875, 0.6875)]
        else:
            return [(0.875, 0.3125, 0.3125, 1, 0.6875, 0.6875)]
    if _d('bGV2ZXI=') in n:
        facing = st.get(_d('ZmFjaW5n'), _d('dXA='))
        if facing == _d('dXA='):
            return [(0.4375, 0.375, 0.4375, 0.5625, 0.625, 0.5625)]
        if facing == _d('ZG93bg=='):
            return [(0.4375, 0, 0.4375, 0.5625, 0.25, 0.5625)]
        if facing == _d('bm9ydGg='):
            return [(0.4375, 0.3125, 0, 0.5625, 0.6875, 0.125)]
        elif facing == _d('c291dGg='):
            return [(0.4375, 0.3125, 0.875, 0.5625, 0.6875, 1)]
        elif facing == _d('d2VzdA=='):
            return [(0, 0.3125, 0.4375, 0.125, 0.6875, 0.5625)]
        else:
            return [(0.875, 0.3125, 0.4375, 1, 0.6875, 0.5625)]
    if n.endswith(_d('X2JlZA==')):
        return [(0, 0, 0, 1, 0.5625, 1)]
    if _d('Y2FycGV0') in n:
        return [(0, 0, 0, 1, 0.0625, 1)]
    if n.endswith(_d('X3JhaWw=')) or _d('cmFpbF8=') in n:
        return [(0, 0, 0, 1, 0.125, 1)]
    if _d('Y2FrZQ==') in n:
        return [(0.0625, 0, 0.0625, 0.9375, 0.5, 0.9375)]
    if _d('bGFkZGVy') in n:
        facing = st.get(_d('ZmFjaW5n'), _d('bm9ydGg='))
        if facing == _d('bm9ydGg='):
            return [(0, 0, 0, 1, 1, 0.1875)]
        elif facing == _d('c291dGg='):
            return [(0, 0, 0.8125, 1, 1, 1)]
        elif facing == _d('d2VzdA=='):
            return [(0, 0, 0, 0.1875, 1, 1)]
        else:
            return [(0.8125, 0, 0, 1, 1, 1)]
    if _d('c2NhZmZvbGRpbmc=') in n:
        return [(0, 0, 0, 1, 1, 1)]
    if _d('Y2hhaW4=') in n:
        return [(0.4375, 0, 0.4375, 0.5625, 1, 0.5625)]
    if _d('aGVhZA==') in n or _d('c2t1bGw=') in n:
        return [(0.25, 0, 0.25, 0.75, 0.5, 0.75)]
    if _d('bGVjdGVybg==') in n:
        return [(0, 0, 0, 1, 0.8125, 1)]
    if _d('Z3JpbmRzdG9uZQ==') in n:
        return [(0.125, 0.4375, 0.125, 0.875, 0.8125, 0.875)]
    if _d('c3RvbmVjdXR0ZXI=') in n:
        return [(0, 0, 0, 1, 0.5625, 1)]
    if _d('Y29tcG9zdGVy') in n:
        return [(0, 0, 0, 1, 0.125, 1)]
    if n.endswith(_d('X3NhcGxpbmc=')) or n.endswith(_d('X2Zsb3dlcg==')) or n.endswith(_d('X211c2hyb29t')) or (n in (_d('ZGVhZF9idXNo'), _d('ZmVybg=='), _d('Z3Jhc3M='), _d('dGFsbF9ncmFzcw=='), _d('c2VhZ3Jhc3M='), _d('a2VscA=='), _d('a2VscF9wbGFudA=='), _d('c3VnYXJfY2FuZQ=='), _d('YmFtYm9v'), _d('Y2FjdHVz'), _d('Y2hvcnVzX3BsYW50'), _d('Y2hvcnVzX2Zsb3dlcg=='), _d('dmluZXM='), _d('dHdpc3RpbmdfdmluZXM='), _d('d2VlcGluZ192aW5lcw=='), _d('bmV0aGVyX3Nwcm91dHM='))):
        return [(0.3125, 0, 0.3125, 0.6875, 0.75, 0.6875)]
    if n.endswith(_d('X2Nyb3A=')) or n.endswith(_d('X3BsYW50')) or n in (_d('Y2Fycm90cw=='), _d('cG90YXRvZXM='), _d('d2hlYXQ='), _d('YmVldHJvb3Rz'), _d('bmV0aGVyX3dhcnQ='), _d('c3dlZXRfYmVycnlfYnVzaA==')):
        return [(0.25, 0, 0.25, 0.75, 0.5, 0.75)]
    return [(0, 0, 0, 1, 1, 1)]

def _get_block_preview_data(blocks, width, height, length):
    _d('R2VuZXJhdGUgc3ViLWJveCBwcmV2aWV3IGRhdGEuIEVhY2ggYmxvY2sgZGVjb21wb3NlZCBieSBfZ2V0X2JveCgpLiBSZXR1cm5zIGxpc3Qgb2Yge3gseSx6LG94LG95LG96LHN4LHN5LHN6LHQsdGMsZ3gsZ3ksZ3p9IHdpdGggY2VudGVyZWQgY29vcmRzLg==')
    result = []
    cx = width / 2
    cz = length / 2
    for block in blocks:
        if isinstance(block, (list, tuple)) and len(block) >= 4:
            (x, y, z) = (block[0], block[1], block[2])
            bid = block[3] if len(block) > 3 else ''
        elif isinstance(block, dict):
            x = block.get(_d('eA=='), 0)
            y = block.get(_d('eQ=='), 0)
            z = block.get(_d('eg=='), 0)
            bid = block.get(_d('aWQ='), '')
        else:
            continue
        if not bid or bid in (_d('YWly'), _d('bWluZWNyYWZ0OmFpcg==')):
            continue
        candidates = list(_texture_name(bid))
        if not candidates:
            tex = bid.split(_d('Og=='))[-1].split(_d('Ww=='))[0] + _d('LnBuZw==')
            candidates = [tex]
        else:
            tex = candidates[0]
        gx = int(x)
        gy = int(y)
        gz = int(z)
        bx = gx - cx
        by = gy
        bz = gz - cz
        boxes = _z23(bid)
        for (bx1, by1, bz1, bx2, by2, bz2) in boxes:
            result.append({_d('eA=='): bx, _d('eQ=='): by, _d('eg=='): bz, _d('b3g='): bx1, _d('b3k='): by1, _d('b3o='): bz1, _d('c3g='): bx2 - bx1, _d('c3k='): by2 - by1, _d('c3o='): bz2 - bz1, _d('dA=='): tex, _d('dGM='): candidates, _d('Z3g='): gx, _d('Z3k='): gy, _d('Z3o='): gz})
    return result
