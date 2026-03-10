// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title WaterDistribution
 * @author Tap Link Team
 * @notice Gère la distribution d'eau, les crédits RFID et la traçabilité.
 */
contract WaterDistribution {
    address public owner;
    uint256 public pricePerLiter; // En "unités" de compte (ex: cents)

    struct User {
        string rfidId;
        uint256 balance;
        uint256 totalWaterPurchased;
        bool isRegistered;
    }

    struct Tap {
        uint256 id;
        string location;
        bool isActive;
    }

    struct TransactionRecord {
        string rfidId;
        uint256 tapId;
        uint256 amountLiters;
        uint256 totalPrice;
        uint256 timestamp;
    }

    mapping(string => User) public users;
    mapping(uint256 => Tap) public taps;
    TransactionRecord[] public history;

    event UserRegistered(string rfidId);
    event BalanceToppedUp(string rfidId, uint256 amount);
    event WaterPurchased(string rfidId, uint256 liters, uint256 cost, uint256 tapId);
    event TapAdded(uint256 tapId, string location);

    modifier onlyOwner() {
        require(msg.sender == owner, "Seul l'admin peut faire cela");
        _;
    }

    constructor(uint256 _initialPrice) {
        owner = msg.sender;
        pricePerLiter = _initialPrice;
    }

    function addTap(uint256 _tapId, string memory _location) public onlyOwner {
        taps[_tapId] = Tap(_tapId, _location, true);
        emit TapAdded(_tapId, _location);
    }

    function registerUser(string memory _rfidId) public {
        require(!users[_rfidId].isRegistered, "Deja enregistre");
        users[_rfidId] = User(_rfidId, 0, 0, true);
        emit UserRegistered(_rfidId);
    }

    function topUpBalance(string memory _rfidId, uint256 _amount) public onlyOwner {
        require(users[_rfidId].isRegistered, "Utilisateur inconnu");
        users[_rfidId].balance += _amount;
        emit BalanceToppedUp(_rfidId, _amount);
    }

    function buyWater(string memory _rfidId, uint256 _tapId, uint256 _liters) public {
        User storage user = users[_rfidId];
        require(user.isRegistered, "Utilisateur non enregistre");
        require(taps[_tapId].isActive, "Robinet inactif");

        uint256 cost = _liters * pricePerLiter;
        require(user.balance >= cost, "Solde insuffisant");

        user.balance -= cost;
        user.totalWaterPurchased += _liters;

        history.push(TransactionRecord({
            rfidId: _rfidId,
            tapId: _tapId,
            amountLiters: _liters,
            totalPrice: cost,
            timestamp: block.timestamp
        }));

        emit WaterPurchased(_rfidId, _liters, cost, _tapId);
    }

    function getUserBalance(string memory _rfidId) public view returns (uint256) {
        return users[_rfidId].balance;
    }
}