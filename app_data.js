const AppData = {
  init() {
    const initialized = localStorage.getItem('appInitialized');

    if (initialized === 'true') {
      console.log('App data already initialized.');
      return;
    }

    console.log('Initializing app data in Local Storage...');

    try {
      // Initialize Users Collection
      const users = [
        {
          id: "user_admin_001",
          uid: "H1oRu2tZWgVidJ17lYt6lY99lJs1",
          firstName: "Rajesh",
          lastName: "Kumar",
          role: "admin",
          fullName: "Rajesh Kumar",
          phone: "+919876543210",
          email: "rajesh.kumar@ordermgmt.com",
          location: {
            city: "Surat",
            state: "Gujarat",
            pincode: "395007"
          },
          waitlistStatus: "approved",
          isBlacklisted: false,
          status: "active",
          profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: true,
            userUpdates: true
          },
          lastLoginAt: "2025-12-14T08:30:00Z",
          lastActive: "2025-12-14T09:15:22.5Z",
          createdAt: "2024-01-15T10:00:00Z"
        },
        {
          id: "user_admin_002",
          uid: "A2pQw3uYxHzMbG8kLnP7mZ11nKt2",
          firstName: "Priya",
          lastName: "Shah",
          role: "admin",
          fullName: "Priya Shah",
          phone: "+919823456789",
          email: "priya.shah@ordermgmt.com",
          location: {
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400001"
          },
          waitlistStatus: "approved",
          isBlacklisted: false,
          status: "active",
          profileImageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: true,
            userUpdates: true
          },
          lastLoginAt: "2025-12-13T18:45:00Z",
          lastActive: "2025-12-13T20:30:11.2Z",
          createdAt: "2024-02-20T14:30:00Z"
        },
        {
          id: "user_agent_001",
          uid: "B3rRx4vZyIaMcH9lMoQ8nA22oLu3",
          firstName: "Sandu",
          lastName: "Maheshwari",
          role: "agent",
          fullName: "Sandu Maheshwari",
          phone: "+911234567890",
          email: "sandu.maheshwari@ordermgmt.com",
          location: {
            city: "Nagar",
            state: "Maharashtra",
            pincode: "224400"
          },
          waitlistStatus: "approved",
          isBlacklisted: false,
          status: "active",
          profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: true,
            userUpdates: true
          },
          lastLoginAt: "2025-12-14T06:20:00Z",
          lastActive: "2025-12-14T08:45:33.1Z",
          createdAt: "2025-04-01T01:08:00.573389Z"
        },
        {
          id: "user_agent_002",
          uid: "C4sWy5aAzJbNdI0mNpR9oB33pMv4",
          firstName: "Amit",
          lastName: "Patel",
          role: "agent",
          fullName: "Amit Patel",
          phone: "+919876501234",
          email: "amit.patel@ordermgmt.com",
          location: {
            city: "Ahmedabad",
            state: "Gujarat",
            pincode: "380001"
          },
          waitlistStatus: "approved",
          isBlacklisted: false,
          status: "active",
          profileImageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: false,
            userUpdates: true
          },
          lastLoginAt: "2025-12-13T10:15:00Z",
          lastActive: "2025-12-13T16:22:45.8Z",
          createdAt: "2025-03-10T11:20:00Z"
        },
        {
          id: "user_agent_003",
          uid: "D5tXz6bBaKcOeJ1nOqS0pC44qNw5",
          firstName: "Neha",
          lastName: "Desai",
          role: "agent",
          fullName: "Neha Desai",
          phone: "+919654321098",
          email: "neha.desai@ordermgmt.com",
          location: {
            city: "Pune",
            state: "Maharashtra",
            pincode: "411001"
          },
          waitlistStatus: "waitlisted",
          isBlacklisted: false,
          status: "inactive",
          profileImageUrl: null,
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: true,
            userUpdates: true
          },
          lastLoginAt: "2025-12-10T12:00:00Z",
          lastActive: "2025-12-10T12:05:10Z",
          createdAt: "2025-12-08T09:30:00Z"
        },
        {
          id: "user_agent_004",
          uid: "E6uYa7cCbLdPfK2oOrT1qD55rOx6",
          firstName: "Vikram",
          lastName: "Singh",
          role: "agent",
          fullName: "Vikram Singh",
          phone: "+919123456780",
          email: "vikram.singh@ordermgmt.com",
          location: {
            city: "Jaipur",
            state: "Rajasthan",
            pincode: "302001"
          },
          waitlistStatus: "waitlisted",
          isBlacklisted: false,
          status: "inactive",
          profileImageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
          notificationSettings: {
            orderUpdates: true,
            systemAlerts: true,
            userUpdates: true
          },
          lastLoginAt: "2025-12-11T14:30:00Z",
          lastActive: "2025-12-11T14:35:20Z",
          createdAt: "2025-12-09T16:45:00Z"
        }
      ];
      localStorage.setItem('users', JSON.stringify(users));

      // Initialize Customers Collection
      const customers = [
        {
          id: "customer_001",
          customId: "CUST-2024-001",
          name: "Varsha Tribhuvan",
          phone: "1234567890",
          email: "varshat@gmail.com",
          address: {
            street: "Nagar Main Road",
            city: "Nagar",
            state: "Maharashtra",
            pincode: "243464"
          },
          gstNumber: "GDJDGSJSJDKAGSJ",
          msmeNumber: null,
          prefferedTransport: "Sandesh Tribhuvan",
          prefferedPaymentDhara: 4,
          isActive: true,
          totalOrders: 12,
          lastOrderDate: "2025-11-28T10:30:00Z",
          createdAt: "2025-07-21T23:03:23.43368Z"
        },
        {
          id: "customer_002",
          customId: "CUST-2024-002",
          name: "Rohan Textiles Private Limited",
          phone: "9876543210",
          email: "rohan.textiles@business.com",
          address: {
            street: "Industrial Estate, Plot No. 45",
            city: "Surat",
            state: "Gujarat",
            pincode: "395008"
          },
          gstNumber: "24AABCR5678M1Z5",
          msmeNumber: "UDYAM-GJ-12-0012345",
          prefferedTransport: "Fast Logistics India",
          prefferedPaymentDhara: 7,
          isActive: true,
          totalOrders: 28,
          lastOrderDate: "2025-12-10T14:20:00Z",
          createdAt: "2024-05-10T08:15:00Z"
        },
        {
          id: "customer_003",
          customId: "CUST-2024-003",
          name: "Meera Fashion Hub",
          phone: "9123456789",
          email: "meera.fashion@shopmail.com",
          address: {
            street: "MG Road, Shop No. 12",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400020"
          },
          gstNumber: "27AAEPM4567N1ZP",
          msmeNumber: null,
          prefferedTransport: "Reliable Transport Services",
          prefferedPaymentDhara: 3,
          isActive: true,
          totalOrders: 15,
          lastOrderDate: "2025-12-05T16:45:00Z",
          createdAt: "2024-08-15T12:00:00Z"
        },
        {
          id: "customer_004",
          customId: "",
          name: "Kiran Fabrics Wholesale",
          phone: "9988776655",
          email: "kiran.fabrics@wholesale.in",
          address: {
            street: "Textile Market Complex, Block B",
            city: "Ahmedabad",
            state: "Gujarat",
            pincode: "380002"
          },
          gstNumber: "24AAEFK7890P1Z2",
          msmeNumber: "UDYAM-GJ-12-0045678",
          prefferedTransport: "Sandesh Tribhuvan",
          prefferedPaymentDhara: 5,
          isActive: true,
          totalOrders: 7,
          lastOrderDate: "2025-11-22T09:30:00Z",
          createdAt: "2025-02-28T10:20:00Z"
        },
        {
          id: "customer_005",
          customId: "CUST-2025-005",
          name: "Aditya Garment Exports",
          phone: "8765432109",
          email: "aditya.exports@company.net",
          address: {
            street: "Export Zone, Gate 3, Unit 7",
            city: "Tirupur",
            state: "Tamil Nadu",
            pincode: "641604"
          },
          gstNumber: "33AABCA1234D1ZX",
          msmeNumber: "UDYAM-TN-19-0098765",
          prefferedTransport: "Fast Logistics India",
          prefferedPaymentDhara: 10,
          isActive: false,
          totalOrders: 3,
          lastOrderDate: "2025-09-15T11:00:00Z",
          createdAt: "2025-01-05T14:30:00Z"
        }
      ];
      localStorage.setItem('customers', JSON.stringify(customers));

      // Initialize Suppliers Collection
      const suppliers = [
        {
          id: "supplier_001",
          customId: "IA-S-1",
          name: "Sandesh Tribhuvan",
          phone: "9325926121",
          email: "sandeshtribhuvan94@gmail.com",
          address: {
            street: "DharanGrast Nagar, near Jagdamba Lawns",
            city: "Vaijapur",
            state: "Maharashtra",
            pincode: "423701"
          },
          gstNumber: "GSTNO0987654321",
          msmeNumber: "",
          businessType: "Trading",
          bankName: "State Bank of India",
          branchName: "Vaijapur Branch",
          accountNumber: "12345678901234",
          ifscCode: "SBIN0012345",
          branchCode: "012345",
          prefferedPaymentDhara: 6,
          isActive: true,
          totalOrders: 45,
          lastOrderDate: "2025-12-12T10:15:00Z",
          createdAt: "2025-05-03T12:31:08.655Z"
        },
        {
          id: "supplier_002",
          customId: "IA-S-2",
          name: "Patel Fabric Industries",
          phone: "9898765432",
          email: "patel.fabrics@industry.com",
          address: {
            street: "GIDC Estate, Plot 23-A",
            city: "Surat",
            state: "Gujarat",
            pincode: "395010"
          },
          gstNumber: "24AAPPP5678Q1Z9",
          msmeNumber: "UDYAM-GJ-12-0023456",
          businessType: "Manufacturing",
          bankName: "HDFC Bank",
          branchName: "Surat Main Branch",
          accountNumber: "56789012345678",
          ifscCode: "HDFC0001234",
          branchCode: "001234",
          prefferedPaymentDhara: 7,
          isActive: true,
          totalOrders: 62,
          lastOrderDate: "2025-12-11T15:30:00Z",
          createdAt: "2024-03-15T09:00:00Z"
        },
        {
          id: "supplier_003",
          customId: "IA-S-3",
          name: "Rajesh Cotton Mills",
          phone: "9876501234",
          email: "rajesh.cotton@mills.in",
          address: {
            street: "Mill Road, Industrial Area",
            city: "Coimbatore",
            state: "Tamil Nadu",
            pincode: "641001"
          },
          gstNumber: "33AARCM7890K1Z4",
          msmeNumber: "UDYAM-TN-19-0034567",
          businessType: "Manufacturing",
          bankName: "ICICI Bank",
          branchName: "Coimbatore RS Puram",
          accountNumber: "90123456789012",
          ifscCode: "ICIC0002345",
          branchCode: "002345",
          prefferedPaymentDhara: 5,
          isActive: true,
          totalOrders: 38,
          lastOrderDate: "2025-12-08T12:45:00Z",
          createdAt: "2024-06-20T11:30:00Z"
        },
        {
          id: "supplier_004",
          customId: "CUSTOM1",
          name: "Mumbai Textile Traders",
          phone: "9123450987",
          email: "mumbai.textile@traders.com",
          address: {
            street: "Kalbadevi Road, Shop Complex 5",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400002"
          },
          gstNumber: "27AAMTT1234L1Z7",
          msmeNumber: null,
          businessType: "Trading",
          bankName: "Axis Bank",
          branchName: "Kalbadevi Branch",
          accountNumber: "23456789012345",
          ifscCode: "UTIB0003456",
          branchCode: "003456",
          prefferedPaymentDhara: 4,
          isActive: true,
          totalOrders: 21,
          lastOrderDate: "2025-12-09T08:20:00Z",
          createdAt: "2024-09-05T14:15:00Z"
        },
        {
          id: "supplier_005",
          customId: "",
          name: "Gupta Handloom Services",
          phone: "8765432198",
          email: "gupta.handloom@services.net",
          address: {
            street: "Handloom Nagar, Lane 12",
            city: "Varanasi",
            state: "Uttar Pradesh",
            pincode: "221001"
          },
          gstNumber: "09AAGHS4567M1Z3",
          msmeNumber: "UDYAM-UP-07-0056789",
          businessType: "Services",
          bankName: "Punjab National Bank",
          branchName: "Varanasi Cantonment",
          accountNumber: "34567890123456",
          ifscCode: "PUNB0004567",
          branchCode: "004567",
          prefferedPaymentDhara: 3,
          isActive: false,
          totalOrders: 9,
          lastOrderDate: "2025-08-20T10:00:00Z",
          createdAt: "2024-11-10T16:00:00Z"
        }
      ];
      localStorage.setItem('suppliers', JSON.stringify(suppliers));

      // Initialize Transport Providers Collection
      const transportProviders = [
        {
          id: "transport_001",
          customId: "IA-T-1",
          name: "Sandesh Tribhuvan",
          phone: "9325926121",
          email: "sandeshtribhuvan94@gmail.com",
          address: {
            street: "DharanGrast Nagar, near Jagdamba Lawns",
            city: "Vaijapur",
            state: "Maharashtra",
            pincode: "423701"
          },
          gstNumber: "GSTNO0987654324",
          isActive: true,
          totalOrders: 52,
          lastOrderDate: "2025-12-13T09:30:00Z",
          createdAt: "2025-05-03T12:35:50.288Z"
        },
        {
          id: "transport_002",
          customId: "IA-T-2",
          name: "Fast Logistics India",
          phone: "9988112233",
          email: "fast.logistics@transport.com",
          address: {
            street: "Transport Hub, Warehouse 8",
            city: "Surat",
            state: "Gujarat",
            pincode: "395006"
          },
          gstNumber: "24AAFLG8901N1Z6",
          isActive: true,
          totalOrders: 78,
          lastOrderDate: "2025-12-12T14:00:00Z",
          createdAt: "2024-04-12T10:20:00Z"
        },
        {
          id: "transport_003",
          customId: "IA-T-3",
          name: "Reliable Transport Services",
          phone: "9876512340",
          email: "reliable.transport@services.in",
          address: {
            street: "Main Highway Road, KM 15",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400070"
          },
          gstNumber: "27AARTS3456O1Z8",
          isActive: true,
          totalOrders: 34,
          lastOrderDate: "2025-12-10T11:15:00Z",
          createdAt: "2024-07-25T13:45:00Z"
        },
        {
          id: "transport_004",
          customId: "",
          name: "Express Cargo Movers",
          phone: "8765409876",
          email: "express.cargo@movers.net",
          address: {
            street: "Logistics Park, Unit 12",
            city: "Pune",
            state: "Maharashtra",
            pincode: "411019"
          },
          gstNumber: "27AAECM6789P1Z1",
          isActive: true,
          totalOrders: 19,
          lastOrderDate: "2025-12-07T16:20:00Z",
          createdAt: "2025-01-18T09:00:00Z"
        },
        {
          id: "transport_005",
          customId: "TRANS-OLD-5",
          name: "National Highway Transporters",
          phone: "9123409876",
          email: "national.highway@transporters.com",
          address: {
            street: "NH 48, Transport Nagar",
            city: "Ahmedabad",
            state: "Gujarat",
            pincode: "380026"
          },
          gstNumber: "24AANHT7890Q1Z2",
          isActive: false,
          totalOrders: 6,
          lastOrderDate: "2025-10-05T08:45:00Z",
          createdAt: "2024-12-01T15:30:00Z"
        }
      ];
      localStorage.setItem('transportProviders', JSON.stringify(transportProviders));

      // Initialize Item Master Collection
      const itemMaster = [
        {
          id: "item_001",
          productName: "Lenovo",
          rate: 152,
          supplierId: "supplier_001"
        },
        {
          id: "item_002",
          productName: "Cotton Silk Blend",
          rate: 185,
          supplierId: "supplier_002"
        },
        {
          id: "item_003",
          productName: "Pure Cotton Fabric",
          rate: 220,
          supplierId: "supplier_003"
        },
        {
          id: "item_004",
          productName: "Polyester Mix",
          rate: 95,
          supplierId: "supplier_002"
        },
        {
          id: "item_005",
          productName: "Silk Georgette",
          rate: 340,
          supplierId: "supplier_004"
        },
        {
          id: "item_006",
          productName: "Linen Blend",
          rate: 275,
          supplierId: "supplier_003"
        },
        {
          id: "item_007",
          productName: "Rayon Fabric",
          rate: 128,
          supplierId: "supplier_001"
        },
        {
          id: "item_008",
          productName: "Chiffon Deluxe",
          rate: 395,
          supplierId: "supplier_004"
        },
        {
          id: "item_009",
          productName: "Denim Heavy Weight",
          rate: 210,
          supplierId: "supplier_002"
        },
        {
          id: "item_010",
          productName: "Velvet Premium",
          rate: 450,
          supplierId: "supplier_004"
        }
      ];
      localStorage.setItem('itemMaster', JSON.stringify(itemMaster));

      // Initialize Orders Collection
      const orders = [
        {
          id: "order_001",
          orderId: "25-26-RKJ-1537",
          status: "unprocessed",
          customerId: "customer_001",
          supplierId: "supplier_001",
          transportProviderId: "transport_001",
          agentId: "user_agent_001",
          createdAt: "2025-10-26T15:34:45.265092Z",
          updatedAt: "2025-11-02T14:03:21.400479Z",
          lastStatusUpdate: "2025-11-02T14:03:21.400479Z",
          dispatchDate: "2025-12-15T00:00:00Z",
          expectedDeliveryDate: null,
          actualDeliveryDate: null,
          dharaApplied: 6,
          totalAmount: 2553600,
          gstRate: 5,
          gstNumber: null,
          invoiceNumber: null,
          invoiceGeneratedAt: null,
          priority: null,
          notes: "Please ensure quality check before dispatch",
          numberOfDesigns: 5,
          shippingReceiverName: null,
          shippingStreet: null,
          shippingCity: null,
          shippingState: null,
          shippingPinCode: null,
          deliveryChalanImages: [],
          products: [
            {
              productName: "Lenovo",
              color: "{\"ink\": 3, \"pink\": 1}",
              quantity: 10,
              cut: "84",
              unitOfCut: "Per Meter",
              numberOfDesigns: 5,
              rate: 152,
              fold: "90",
              packingStyle: "Lump",
              productTotalAmount: 2553600,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1558769132-cb1aea3c5843"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-10-26T15:35:02.850781Z",
              updatedBy: "user_agent_001"
            }
          ]
        },
        {
          id: "order_002",
          orderId: "25-26-ABC-1001",
          status: "processed",
          customerId: "customer_002",
          supplierId: "supplier_002",
          transportProviderId: "transport_002",
          agentId: "user_agent_002",
          createdAt: "2025-11-05T09:20:30.5Z",
          updatedAt: "2025-11-22T11:45:15.8Z",
          lastStatusUpdate: "2025-11-22T11:45:15.8Z",
          dispatchDate: "2025-11-20T00:00:00Z",
          expectedDeliveryDate: "2025-11-25T00:00:00Z",
          actualDeliveryDate: "2025-11-24T14:30:00Z",
          dharaApplied: 7,
          totalAmount: 4625000,
          gstRate: 12,
          gstNumber: "24AABCR5678M1Z5",
          invoiceNumber: "INV-2025-1001",
          invoiceGeneratedAt: "2025-11-22T12:00:00Z",
          priority: "high",
          notes: "Urgent delivery required for Diwali season",
          numberOfDesigns: 8,
          shippingReceiverName: "Warehouse Manager - Rohan Textiles",
          shippingStreet: "Warehouse Complex, Bay 3",
          shippingCity: "Bhiwandi",
          shippingState: "Maharashtra",
          shippingPinCode: "421302",
          deliveryChalanImages: [
            {
              type: "challan",
              url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            }
          ],
          products: [
            {
              productName: "Cotton Silk Blend",
              color: "{\"red\": 5, \"blue\": 3, \"green\": 2}",
              quantity: 25,
              cut: "100",
              unitOfCut: "Per Meter",
              numberOfDesigns: 8,
              rate: 185,
              fold: "120",
              packingStyle: "Roll",
              productTotalAmount: 4625000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1509631179647-0177331693ae"
                },
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-11-05T09:21:00Z",
              updatedBy: "user_agent_002"
            },
            {
              status: "processed",
              timestamp: "2025-11-22T11:45:15.8Z",
              updatedBy: "user_admin_001"
            }
          ]
        },
        {
          id: "order_003",
          orderId: "25-26-MNP-2048",
          status: "cancelled",
          customerId: "customer_003",
          supplierId: "supplier_003",
          transportProviderId: "transport_003",
          agentId: "user_agent_001",
          createdAt: "2025-10-15T14:10:20.3Z",
          updatedAt: "2025-10-18T16:30:45.2Z",
          lastStatusUpdate: "2025-10-18T16:30:45.2Z",
          dispatchDate: "2025-10-25T00:00:00Z",
          expectedDeliveryDate: null,
          actualDeliveryDate: null,
          dharaApplied: 3,
          totalAmount: 1980000,
          gstRate: 5,
          gstNumber: null,
          invoiceNumber: null,
          invoiceGeneratedAt: null,
          priority: "medium",
          notes: "Order cancelled due to payment issues",
          numberOfDesigns: 6,
          shippingReceiverName: null,
          shippingStreet: null,
          shippingCity: null,
          shippingState: null,
          shippingPinCode: null,
          deliveryChalanImages: [],
          products: [
            {
              productName: "Pure Cotton Fabric",
              color: "{\"white\": 6, \"cream\": 3}",
              quantity: 15,
              cut: "90",
              unitOfCut: "Per Meter",
              numberOfDesigns: 6,
              rate: 220,
              fold: "80",
              packingStyle: "Lump",
              productTotalAmount: 1980000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-10-15T14:11:00Z",
              updatedBy: "user_agent_001"
            },
            {
              status: "cancelled",
              timestamp: "2025-10-18T16:30:45.2Z",
              updatedBy: "user_admin_002"
            }
          ]
        },
        {
          id: "order_004",
          orderId: "25-26-XYZ-3102",
          status: "unprocessed",
          customerId: "customer_004",
          supplierId: "supplier_002",
          transportProviderId: "transport_001",
          agentId: "user_agent_002",
          createdAt: "2025-12-12T10:05:30.1Z",
          updatedAt: "2025-12-12T10:05:30.1Z",
          lastStatusUpdate: "2025-12-12T10:05:30.1Z",
          dispatchDate: "2025-12-14T00:00:00Z",
          expectedDeliveryDate: "2025-12-18T00:00:00Z",
          actualDeliveryDate: null,
          dharaApplied: 5,
          totalAmount: 3325000,
          gstRate: 12,
          gstNumber: "24AAEFK7890P1Z2",
          invoiceNumber: null,
          invoiceGeneratedAt: null,
          priority: "high",
          notes: "Customer needs this urgently for upcoming event",
          numberOfDesigns: 10,
          shippingReceiverName: null,
          shippingStreet: null,
          shippingCity: null,
          shippingState: null,
          shippingPinCode: null,
          deliveryChalanImages: [],
          products: [
            {
              productName: "Polyester Mix",
              color: "{\"black\": 8, \"navy\": 4, \"grey\": 3}",
              quantity: 35,
              cut: "75",
              unitOfCut: "Per Meter",
              numberOfDesigns: 10,
              rate: 95,
              fold: "100",
              packingStyle: "Roll",
              productTotalAmount: 3325000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-12-12T10:05:30.1Z",
              updatedBy: "user_agent_002"
            }
          ]
        },
        {
          id: "order_005",
          orderId: "25-26-QRS-4567",
          status: "processed",
          customerId: "customer_001",
          supplierId: "supplier_004",
          transportProviderId: "transport_002",
          agentId: "user_agent_001",
          createdAt: "2025-11-18T08:15:10.5Z",
          updatedAt: "2025-12-01T10:20:35.8Z",
          lastStatusUpdate: "2025-12-01T10:20:35.8Z",
          dispatchDate: "2025-11-25T00:00:00Z",
          expectedDeliveryDate: "2025-11-30T00:00:00Z",
          actualDeliveryDate: "2025-11-29T16:45:00Z",
          dharaApplied: 4,
          totalAmount: 5100000,
          gstRate: 5,
          gstNumber: "GDJDGSJSJDKAGSJ",
          invoiceNumber: "INV-2025-1024",
          invoiceGeneratedAt: "2025-12-01T10:30:00Z",
          priority: "medium",
          notes: "Regular customer - maintain quality standards",
          numberOfDesigns: 12,
          shippingReceiverName: "Ramesh Kumar",
          shippingStreet: "Godown Area, Lane 5",
          shippingCity: "Aurangabad",
          shippingState: "Maharashtra",
          shippingPinCode: "431001",
          deliveryChalanImages: [
            {
              type: "challan",
              url: "https://images.unsplash.com/photo-1568667256549-094345857637"
            }
          ],
          products: [
            {
              productName: "Silk Georgette",
              color: "{\"maroon\": 4, \"gold\": 3, \"silver\": 2}",
              quantity: 15,
              cut: "120",
              unitOfCut: "Per Meter",
              numberOfDesigns: 12,
              rate: 340,
              fold: "110",
              packingStyle: "Roll",
              productTotalAmount: 5100000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d"
                },
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-11-18T08:15:30Z",
              updatedBy: "user_agent_001"
            },
            {
              status: "processed",
              timestamp: "2025-12-01T10:20:35.8Z",
              updatedBy: "user_admin_001"
            }
          ]
        },
        {
          id: "order_006",
          orderId: "25-26-DEF-7890",
          status: "unprocessed",
          customerId: "customer_002",
          supplierId: "supplier_003",
          transportProviderId: "transport_004",
          agentId: "user_agent_002",
          createdAt: "2025-12-13T11:30:20.4Z",
          updatedAt: "2025-12-13T11:30:20.4Z",
          lastStatusUpdate: "2025-12-13T11:30:20.4Z",
          dispatchDate: "2025-12-16T00:00:00Z",
          expectedDeliveryDate: "2025-12-20T00:00:00Z",
          actualDeliveryDate: null,
          dharaApplied: 7,
          totalAmount: 4950000,
          gstRate: 12,
          gstNumber: "24AABCR5678M1Z5",
          invoiceNumber: null,
          invoiceGeneratedAt: null,
          priority: null,
          notes: "Standard order for winter collection",
          numberOfDesigns: 9,
          shippingReceiverName: null,
          shippingStreet: null,
          shippingCity: null,
          shippingState: null,
          shippingPinCode: null,
          deliveryChalanImages: [],
          products: [
            {
              productName: "Linen Blend",
              color: "{\"beige\": 5, \"brown\": 4, \"olive\": 2}",
              quantity: 20,
              cut: "95",
              unitOfCut: "Per Meter",
              numberOfDesigns: 9,
              rate: 275,
              fold: "85",
              packingStyle: "Lump",
              productTotalAmount: 4950000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-12-13T11:30:20.4Z",
              updatedBy: "user_agent_002"
            }
          ]
        },
        {
          id: "order_007",
          orderId: "25-26-LMN-5678",
          status: "unprocessed",
          customerId: "customer_003",
          supplierId: "supplier_001",
          transportProviderId: "transport_003",
          agentId: "user_agent_001",
          createdAt: "2025-12-10T09:45:15.2Z",
          updatedAt: "2025-12-10T09:45:15.2Z",
          lastStatusUpdate: "2025-12-10T09:45:15.2Z",
          dispatchDate: "2025-12-13T00:00:00Z",
          expectedDeliveryDate: null,
          actualDeliveryDate: null,
          dharaApplied: 3,
          totalAmount: 1536000,
          gstRate: 5,
          gstNumber: "27AAEPM4567N1ZP",
          invoiceNumber: null,
          invoiceGeneratedAt: null,
          priority: "high",
          notes: "Due tomorrow - priority dispatch",
          numberOfDesigns: 4,
          shippingReceiverName: null,
          shippingStreet: null,
          shippingCity: null,
          shippingState: null,
          shippingPinCode: null,
          deliveryChalanImages: [],
          products: [
            {
              productName: "Rayon Fabric",
              color: "{\"purple\": 3, \"lavender\": 2}",
              quantity: 12,
              cut: "80",
              unitOfCut: "Per Meter",
              numberOfDesigns: 4,
              rate: 128,
              fold: "75",
              packingStyle: "Roll",
              productTotalAmount: 1536000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1602810319428-019254ad2138"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-12-10T09:45:15.2Z",
              updatedBy: "user_agent_001"
            }
          ]
        },
        {
          id: "order_008",
          orderId: "25-26-PQR-8901",
          status: "processed",
          customerId: "customer_004",
          supplierId: "supplier_004",
          transportProviderId: "transport_001",
          agentId: "user_agent_002",
          createdAt: "2025-11-01T13:20:40.6Z",
          updatedAt: "2025-11-15T15:10:25.9Z",
          lastStatusUpdate: "2025-11-15T15:10:25.9Z",
          dispatchDate: "2025-11-08T00:00:00Z",
          expectedDeliveryDate: "2025-11-13T00:00:00Z",
          actualDeliveryDate: "2025-11-12T10:30:00Z",
          dharaApplied: 5,
          totalAmount: 7110000,
          gstRate: 12,
          gstNumber: "24AAEFK7890P1Z2",
          invoiceNumber: "INV-2025-1015",
          invoiceGeneratedAt: "2025-11-15T16:00:00Z",
          priority: "medium",
          notes: "Excellent quality maintained - customer satisfied",
          numberOfDesigns: 15,
          shippingReceiverName: "Vijay Patel",
          shippingStreet: "Wholesale Market, Shop 45",
          shippingCity: "Gandhinagar",
          shippingState: "Gujarat",
          shippingPinCode: "382010",
          deliveryChalanImages: [
            {
              type: "challan",
              url: "https://images.unsplash.com/photo-1554224311-beee0c58a2a0"
            }
          ],
          products: [
            {
              productName: "Chiffon Deluxe",
              color: "{\"peach\": 6, \"coral\": 4, \"mint\": 3}",
              quantity: 18,
              cut: "110",
              unitOfCut: "Per Meter",
              numberOfDesigns: 15,
              rate: 395,
              fold: "95",
              packingStyle: "Roll",
              productTotalAmount: 7110000,
              images: [
                {
                  type: "product",
                  url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
                }
              ]
            }
          ],
          statusHistory: [
            {
              status: "unprocessed",
              timestamp: "2025-11-01T13:21:00Z",
              updatedBy: "user_agent_002"
            },
            {
              status: "processed",
              timestamp: "2025-11-15T15:10:25.9Z",
              updatedBy: "user_admin_002"
            }
          ]
        }
      ];
      localStorage.setItem('orders', JSON.stringify(orders));

      // Mark as initialized
      localStorage.setItem('appInitialized', 'true');

      console.log('✅ App data successfully initialized in Local Storage!');
      console.log('📦 Collections initialized:');
      console.log(`   - Users: ${users.length} records`);
      console.log(`   - Customers: ${customers.length} records`);
      console.log(`   - Suppliers: ${suppliers.length} records`);
      console.log(`   - Transport Providers: ${transportProviders.length} records`);
      console.log(`   - Item Master: ${itemMaster.length} records`);
      console.log(`   - Orders: ${orders.length} records`);

    } catch (error) {
      console.error('❌ Error initializing app data:', error);
      // Clean up on error
      localStorage.removeItem('appInitialized');
    }
  }
};

AppData.init();